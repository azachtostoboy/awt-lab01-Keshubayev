"use client";

import { useState } from "react";

type LikeButtonProps = {
    initialLikes: number;
};

export default function LikeButton({ initialLikes }: LikeButtonProps) {
    const [likes, setLikes] = useState<number>(initialLikes);

    return (
        <button
            onClick={() => setLikes(likes + 1)}
            className="flex items-center gap-2 bg-emerald-950/40 text-emerald-400 px-5 py-2.5 rounded-xl border border-emerald-800/40 hover:bg-emerald-900/40 hover:border-emerald-700/60 transition font-medium shadow-lg shadow-emerald-950/20 active:scale-95"
        >
            <span>❤</span>
            <span>{likes} лайков</span>
        </button>
    );
}