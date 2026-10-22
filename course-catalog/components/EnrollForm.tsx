"use client";

import { useState, type FormEvent } from "react";
import type { Enrollment } from "@/lib/courses";

const API = process.env.NEXT_PUBLIC_API_URL;

type EnrollFormProps = {
    courseId: string;
};

type Status = "idle" | "sending" | "done" | "rejected" | "error";

export function EnrollForm({ courseId }: EnrollFormProps) {
    const [studentName, setStudentName] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [message, setMessage] = useState("");

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("sending");
        try {
            const res = await fetch(`${API}/enrollments`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ courseId, studentName }),
            });
            if (res.status === 422) {
                const body = await res.json();
                setMessage(body.detail?.[0]?.msg ?? "Validation error");
                setStatus("rejected");
                return;
            }
            if (!res.ok) throw new Error(`API error: ${res.status}`);
            const enrollment: Enrollment = await res.json();
            setMessage(`Enrollment number: ${enrollment.id}`);
            setStatus("done");
        } catch {
            setStatus("error");
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex max-w-sm flex-col gap-3 bg-zinc-900/50 border border-zinc-800/80 p-5 rounded-2xl"
        >
            <label htmlFor="studentName" className="text-sm font-medium text-zinc-300">
                Your name
            </label>
            <input
                id="studentName"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Введите имя (минимум 2 буквы)..."
                className="rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-zinc-100 focus:outline-none focus:border-emerald-500 transition"
            />
            <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold px-4 py-2.5 transition cursor-pointer"
            >
                Enroll
            </button>
            {status === "done" && (
                <p className="text-emerald-400 text-sm font-medium">
                    You are enrolled. {message}
                </p>
            )}
            {status === "rejected" && (
                <p className="text-red-400 text-sm">
                    The server rejected the data: {message}
                </p>
            )}
            {status === "error" && (
                <p className="text-red-400 text-sm">Could not submit the enrollment</p>
            )}
        </form>
    );
}

export default EnrollForm;