"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [resp, setResp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

  async function callBackend() {
    setLoading(true);
    setResp(null);
    try {
      const r = await fetch(`${backendBase}/api/test`);
      const json = await r.json();
      setResp(JSON.stringify(json, null, 2));
    } catch (err: any) {
      setResp(`Error: ${err?.message || String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert h-5 w-[100px]"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Backend testing with Next.js and FastAPI
          </h1>

          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Click the button to call the FastAPI backend and display its response.
          </p>

          <div className="mt-4 flex gap-3">
            <button
              className="rounded bg-black/90 px-4 py-2 text-white"
              onClick={callBackend}
              disabled={loading}
            >
              {loading ? "Loading..." : "Call Backend"}
            </button>
          </div>

          <pre className="mt-4 w-[480px] rounded border p-3 text-left text-sm">{resp ?? "No response yet"}</pre>
        </div>

        <div className="mt-8 text-sm text-zinc-500">Next.js frontend → FastAPI backend (localhost)</div>
      </main>
    </div>
  );
}
