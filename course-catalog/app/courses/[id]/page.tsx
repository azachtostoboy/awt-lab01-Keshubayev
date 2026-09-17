import { getCourse, getCourses } from "@/lib/courses";
import { notFound } from "next/navigation";
import LikeButton from "@/components/LikeButton";
import Link from "next/link";

type PageProps = {
    params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
    const courses = await getCourses();
    return courses.map((course) => ({
        id: course.id,
    }));
}

export default async function CoursePage({ params }: PageProps) {
    const { id } = await params;
    const course = await getCourse(id);

    if (!course) {
        notFound();
    }

    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 p-8">
            <div className="max-w-4xl mx-auto">
                <Link href="/courses" className="text-emerald-400 hover:text-emerald-300 mb-6 inline-flex items-center gap-2 transition">
                    <span>←</span> Назад к каталогу
                </Link>

                <h1 className="text-4xl font-extrabold mb-4 text-white">{course.title}</h1>
                <p className="text-xl text-zinc-300 mb-8 leading-relaxed">{course.description}</p>

                <div className="flex flex-wrap items-center gap-6 mb-8 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-zinc-300">
                    <span>Кредиты: <strong className="text-emerald-400">{course.credits}</strong></span>
                    <span>Тип: <strong className="text-emerald-400">{course.isElective ? "По выбору (Elective)" : "Обязательный (Mandatory)"}</strong></span>
                </div>

                <LikeButton initialLikes={course.likes} />
            </div>
        </main>
    );
}