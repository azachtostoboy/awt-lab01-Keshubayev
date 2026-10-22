"use client";

import { useState } from "react";
import useSWR from "swr";
import type { Course } from "@/lib/courses";

const API = process.env.NEXT_PUBLIC_API_URL;

async function fetcher(url: string): Promise<Course[]> {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
    }
    return res.json();
}

export function ElectiveFilter() {
    const [onlyElective, setOnlyElective] = useState(false);
    const query = onlyElective ? "?is_elective=true" : "";
    const { data, error, isLoading } = useSWR(`${API}/courses${query}`, fetcher);

    return (
        <div className="space-y-4">
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-zinc-200 font-medium">
                <input
                    type="checkbox"
                    checked={onlyElective}
                    onChange={(e) => setOnlyElective(e.target.checked)}
                    className="w-4 h-4 accent-emerald-500 rounded"
                />
                Electives only
            </label>
            {error && <p className="text-red-400">Failed to load courses</p>}
            {isLoading && <p className="text-zinc-400">Loading…</p>}
            {data && (
                <ul className="list-disc pl-6 space-y-2 text-zinc-200">
                    {data.map((c) => (
                        <li key={c.id}>
                            <span className="font-semibold text-white">{c.title}</span> — {c.credits} cr.
                            {c.isElective && <span className="text-emerald-400"> · elective</span>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ElectiveFilter;