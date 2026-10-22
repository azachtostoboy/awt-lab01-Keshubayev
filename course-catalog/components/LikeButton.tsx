"use client";

import { useState } from "react";
import type { Course } from "@/lib/courses";

const API = process.env.NEXT_PUBLIC_API_URL;

type LikeButtonProps = {
    courseId: string;
    initialLikes: number;
};

export function LikeButton({ courseId, initialLikes }: LikeButtonProps) {
    const [likes, setLikes] = useState<number>(initialLikes);
    const [failed, setFailed] = useState(false);

    async function handleClick() {
        setFailed(false);
        try {
            const res = await fetch(`${API}/courses/${courseId}/like`, {
                method: "POST",
            });
            if (!res.ok) throw new Error(`API error: ${res.status}`);
            const course: Course = await res.json();
            setLikes(course.likes);
        } catch {
            setFailed(true);
        }
    }

    return (
        <div className="space-y-2">
            <button
                onClick={handleClick}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 hover:bg-emerald-950/60 border border-zinc-800 hover:border-emerald-500/60 text-zinc-100 hover:text-emerald-400 px-4 py-2 font-medium transition cursor-pointer"
            >
                ❤️ <span>{likes}</span>
            </button>
            {failed && <p className="text-red-500 text-sm">Failed to like the course</p>}
        </div>
    );
}

export default LikeButton;