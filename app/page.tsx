"use client";

import { useEffect, useState } from "react";
import FeatureCard from "./components/FeatureCard";
import fa from "./locals/fa";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth");
      if (raw) {
        const parsed = JSON.parse(raw);
        setIsLoggedIn(true);
        setEmail(parsed?.email ?? null);
      }
    } catch {}
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    setIsLoggedIn(false);
    setEmail(null);
    document.cookie = "auth=; Max-Age=0; Path=/";
    window.location.href = "/Login";
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-indigo-50">
      <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
              {isLoggedIn ? fa.homeWelcomeUser : fa.homeWelcomeGuest}
            </h1>
            <p className="mt-4 text-gray-600 leading-7">
              {isLoggedIn ? `${fa.homeHeroUser}` : fa.homeHeroGuest}
            </p>
            <div className="mt-8 flex gap-3">
              {!isLoggedIn ? (
                <a
                  href="/Login"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md"
                >
                  {fa.homeLoginCta}
                </a>
              ) : (
                <button
                  onClick={handleLogout}
                  className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-900 px-5 py-2.5 rounded-lg font-semibold"
                >
                  {fa.homeLogout}
                </button>
              )}
              <a
                href="#features"
                className="inline-block border border-indigo-200 hover:border-indigo-300 text-indigo-700 px-5 py-2.5 rounded-lg font-semibold bg-white"
              >
                {fa.homeLearnMore}
              </a>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-indigo-100">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-indigo-50">
                <div className="text-3xl">⚡</div>
                <div className="mt-2 font-bold">سریع</div>
                <div className="text-sm text-gray-600 mt-1"></div>
              </div>
              <div className="p-4 rounded-xl bg-purple-50">
                <div className="text-3xl">🔒</div>
                <div className="mt-2 font-bold">ایمن</div>
                <div className="text-sm text-gray-600 mt-1"></div>
              </div>
              <div className="p-4 rounded-xl bg-pink-50">
                <div className="text-3xl">✨</div>
                <div className="mt-2 font-bold"></div>
                <div className="text-sm text-gray-600 mt-1"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-6 md:px-12 lg:px-20 pb-20">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          <FeatureCard
            title={fa.featureSimpleTitle}
            desc={fa.featureSimpleDesc}
            emoji="👍"
          />
          <FeatureCard
            title={fa.featureResponsiveTitle}
            desc={fa.featureResponsiveDesc}
            emoji="📱"
          />
          <FeatureCard
            title={fa.featureExtensibleTitle}
            desc={fa.featureExtensibleDesc}
            emoji="🧩"
          />
        </div>
      </section>
    </main>
  );
}
