"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function ConnexionPage() {
  return (
    <Suspense fallback={null}>
      <ConnexionForm />
    </Suspense>
  );
}

function ConnexionForm() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      const next = searchParams.get("next");
      if (next) router.push(next);
      else if (user.role === "admin") router.push("/admin");
      else if (user.role === "vendeur") router.push("/vendeur");
      else router.push("/compte");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-1">Connexion</h1>
        <p className="text-sm text-gray-400 mb-6">Content de te revoir sur ZAVANO 👋</p>

        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-900/20 border border-red-900/40 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-300 mb-1 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="toi@exemple.com"
                className="w-full bg-dark-900 border border-purple-900/40 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-zavano-500"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-300 mb-1 block">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-dark-900 border border-purple-900/40 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-zavano-500"
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 disabled:opacity-60">
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Pas encore de compte ?{" "}
          <Link href="/inscription" className="text-zavano-400 hover:text-zavano-300 font-medium">
            Inscris-toi
          </Link>
        </p>
      </div>
    </div>
  );
}
