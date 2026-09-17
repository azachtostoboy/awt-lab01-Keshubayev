import { getCourses } from "@/lib/courses";
import CourseCard from "@/components/CourseCard";

export default async function CoursesPage() {
    const courses = await getCourses();

    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
                        Каталог курсов <span className="text-emerald-400">Forest</span>
                    </h1>
                    <p className="text-zinc-400">
                        Выберите направление для погружения в мир современных веб-технологий.
                    </p>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                    {courses.map((course) => (
                        <CourseCard
                            key={course.id}
                            id={course.id}
                            title={course.title}
                            description={course.description}
                            credits={course.credits}
                            likes={course.likes}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}