import { cookies, headers } from "next/headers";
import { unstable_noStore as noStore } from "next/cache";

export const dynamic = "force-dynamic";

async function getRandomQuote() {
  noStore();
  const res = await fetch("https://dummyjson.com/quotes/random", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch quote");
  return res.json();
}

export default async function DashboardPage() {
  const c = await cookies();
  const h = await headers();
  const quote = await getRandomQuote();
  const user = c.get("auth") ? "client" : "houseguest";
  const fa = (await import("../../locals/fa")).default;

  return (
    <main className="min-h-screen px-6 md:px-12 lg:px-20 py-12">
      <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
        {fa.dashboardTitle}
      </h1>
      <div className="mt-4 bg-white border border-gray-100 rounded-2xl p-6">
        <div className="text-gray-700">
          {fa.dashboardUserStatus}:{" "}
          <span className="font-bold">
            {user === "کاربر" ? fa.dashboardUserAuthed : fa.dashboardUserGuest}
          </span>
        </div>
        <div className="text-gray-700 mt-2">
          {fa.dashboardRandomQuote}:{" "}
          <span className="font-mono">{quote.quote}</span>
        </div>
        <div className="text-gray-500 text-xs mt-4">{fa.dashboardSsrNote}</div>
        <div className="text-gray-400 text-xs mt-2">
          {fa.dashboardUserAgent}: {h.get("user-agent")}
        </div>
      </div>
    </main>
  );
}
