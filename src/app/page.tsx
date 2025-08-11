"use client";
import { useState } from "react";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg("Thanks! You’re on the list.");
        setEmail("");
      } else {
        setMsg(data?.error || "Something went wrong.");
      }
    } catch {
      setMsg("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-md space-y-4">
        <h1 className="text-3xl font-semibold">ARM. — Future Coming Soon</h1>
        <p className="text-neutral-600 text-sm">Get notified when we launch.</p>
        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 border rounded-xl px-3 py-2"
          />
          <button disabled={loading} className="rounded-xl px-4 py-2 bg-black text-white disabled:opacity-50">
            {loading ? "Submitting..." : "Notify me"}
          </button>
        </form>
        {msg && <p className="text-sm">{msg}</p>}
        <p className="text-xs text-neutral-500">No spam. Unsubscribe anytime.</p>
      </div>
    </main>
  );
}
