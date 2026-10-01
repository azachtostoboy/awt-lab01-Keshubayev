import CourseCard from "../../components/CourseCard";
import { getCourses } from "../../lib/courses";

export default async function CoursesPage() {
    const courses = await getCourses();

    return (
        <main className="max-w-6xl mx-auto px-6 py-12">
            {/* Шапка страницы в стиле Forest Lounge */}
            <div className="mb-10 space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 text-xs font-medium tracking-wide">
                    <span>🌲 Образовательные программы</span>
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight text-white">
                    Каталог курсов
                </h1>
                <p className="text-zinc-400 text-base max-w-2xl">
                    Исследуйте актуальные курсы по веб-разработке, базам данных и искусственному интеллекту.
                </p>
            </div>

            {/* Адаптивная сетка: 1 колонка на мобилках, 2 на планшетах, 3 на десктопах */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course: any) => (
                    <CourseCard key={course.id} {...course} />
                ))}
            </div>
        </main>
    );
}