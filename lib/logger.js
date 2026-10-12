import Log from "@/models/Log";

export async function logEvent(type, message, meta = {}) {
  try {
    await Log.create({ type, message, meta });
  } catch (err) {
    // On ne bloque jamais une requête à cause d'un échec de log
    console.error("Erreur logEvent:", err);
  }
}
