"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_KEY = "zavano_cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    setVisible(!window.localStorage.getItem(CONSENT_KEY));
  }, []);

  function saveConsent(includeAnalytics) {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({
      necessary: true,
      analytics: includeAnalytics,
      savedAt: new Date().toISOString(),
    }));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-3xl card p-5 shadow-2xl" role="dialog" aria-labelledby="cookie-consent-title">
      <h2 id="cookie-consent-title" className="font-semibold text-lg">Votre confidentialité compte</h2>
      <p className="text-sm text-gray-300 mt-2 leading-relaxed">
        ZAVANO utilise les cookies nécessaires au fonctionnement du site. Les cookies de mesure d&apos;audience restent désactivés sans votre accord. Vous pouvez modifier votre choix à tout moment.
      </p>
      <p className="text-xs text-gray-500 mt-2">
        Consultez notre <Link href="/cookies" className="text-zavano-300 hover:text-white underline">politique de cookies</Link>.
      </p>
      {customizing && (
        <label className="flex items-center gap-3 mt-4 text-sm text-gray-300">
          <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} className="accent-violet-500" />
          Autoriser les cookies de mesure d&apos;audience (aucun outil de mesure n&apos;est activé actuellement).
        </label>
      )}
      <div className="flex flex-wrap gap-2 mt-5">
        <button type="button" onClick={() => saveConsent(false)} className="btn-secondary text-sm">Refuser les cookies non nécessaires</button>
        <button type="button" onClick={() => setCustomizing((open) => !open)} className="px-4 py-2.5 rounded-xl text-sm text-gray-300 hover:text-white">Personnaliser</button>
        <button type="button" onClick={() => saveConsent(customizing && analytics)} className="btn-primary text-sm">Accepter</button>
      </div>
    </aside>
  );
}
