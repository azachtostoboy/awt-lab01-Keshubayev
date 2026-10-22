import { getCourse } from "@/lib/courses";
import { notFound } from "next/navigation";
import LikeButton from "@/components/LikeButton";
import EnrollForm from "@/components/EnrollForm";
import Link from "next/link";

type PageProps = {
    params: Promise<{ id: string }>;
};

export default async function CoursePage({ params }: PageProps) {
    const { id } = await params;
    const course = await getCourse(id);

    if (!course) {
        notFound();
    }

    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <Link
                    href="/courses"
                    className="text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-2 transition"
                >
                    <span>←</span> Назад к каталогу
                </Link>

                <div>
                    <h1 className="text-4xl font-extrabold mb-4 text-white">{course.title}</h1>
                    <p className="text-xl text-zinc-300 mb-6 leading-relaxed">
                        {course.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-6 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-zinc-300">
            <span>
              Кредиты: <strong className="text-emerald-400">{course.credits}</strong>
            </span>
                        <span>
              Тип:{" "}
                            <strong className="text-emerald-400">
                {course.isElective ? "По выбору (Elective)" : "Обязательный (Mandatory)"}
              </strong>
            </span>
                    </div>
                </div>

                <LikeButton courseId={course.id} initialLikes={course.likes} />

                <div className="pt-4 border-t border-zinc-800/80 space-y-3">
                    <h2 className="text-xl font-bold text-white">Enroll in this course</h2>
                    <EnrollForm courseId={course.id} />
                </div>
            </div>
        </main>
    );
}