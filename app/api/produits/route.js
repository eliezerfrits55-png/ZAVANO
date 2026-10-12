import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { getCurrentUser } from "@/lib/getUser";

// GET /api/produits?categorie=&marque=&genre=&prixMin=&prixMax=&sort=&page=&limit=&search=&mine=true
export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);

    const categorie = searchParams.get("categorie");
    const marque = searchParams.get("marque");
    const genre = searchParams.get("genre");
    const prixMin = searchParams.get("prixMin");
    const prixMax = searchParams.get("prixMax");
    const search = searchParams.get("search");
    const mine = searchParams.get("mine") === "true";
    const sort = searchParams.get("sort") || "popular";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") || "12", 10))
    );

    const query = {};
    if (categorie) query.categorie = categorie;
    if (marque) query.marque = marque;
    if (genre) query.genre = genre;
    if (prixMin || prixMax) {
      query.prix = {};
      if (prixMin) query.prix.$gte = Number(prixMin);
      if (prixMax) query.prix.$lte = Number(prixMax);
    }
    if (search) query.$text = { $search: search };

    if (mine) {
      const user = await getCurrentUser();
      if (!user) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
      query.vendeurId = user.id;
    }

    const sortMap = {
      "price-asc": { prix: 1 },
      "price-desc": { prix: -1 },
      newest: { createdAt: -1 },
      rating: { note: -1 },
      popular: { avis: -1 },
    };

    const [produits, total] = await Promise.all([
      Product.find(query)
        .sort(sortMap[sort] || sortMap.popular)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Product.countDocuments(query),
    ]);

    const response = NextResponse.json({
      produits,
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
    if (!mine) {
      response.headers.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    }
    return response;
  } catch (err) {
    console.error("Erreur GET /api/produits:", err);
    return NextResponse.json(
      { error: "Erreur serveur lors du chargement des produits." },
      { status: 500 }
    );
  }
}

// POST /api/produits — réservé aux vendeurs et admins
export async function POST(request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== "vendeur" && user.role !== "admin")) {
      return NextResponse.json(
        { error: "Accès réservé aux vendeurs." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { nom, prix, categorie } = body;

    if (!nom || prix == null || !categorie) {
      return NextResponse.json(
        { error: "Nom, prix et catégorie sont requis." },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.create({
      ...body,
      vendeurId: user.id,
    });

    return NextResponse.json({ produit: product }, { status: 201 });
  } catch (err) {
    console.error("Erreur POST /api/produits:", err);
    return NextResponse.json(
      { error: "Erreur serveur lors de la création du produit." },
      { status: 500 }
    );
  }
}
