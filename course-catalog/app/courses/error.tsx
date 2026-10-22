"use client";

import { useEffect } from "react";

export default function Error({
                                  error,
                                  retry,
                              }: {
    error: Error & { digest?: string };
    retry: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 p-8 flex items-center justify-center">
            <div className="max-w-md w-full bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 text-center space-y-4">
                <h1 className="text-2xl font-bold text-white">Something went wrong</h1>
                <p className="text-zinc-400 text-sm">
                    Could not load the data. The backend may not be running.
                </p>
                <button
                    onClick={() => retry()}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 transition cursor-pointer"
                >
                    Try again
                </button>
            </div>
        </main>
    );
}