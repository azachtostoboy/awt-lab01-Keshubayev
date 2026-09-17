export default function AboutPage() {
    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 p-8 flex items-center justify-center">
            <div className="max-w-3xl mx-auto space-y-6">
                {/* Бейдж */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 text-sm font-medium tracking-wide shadow-inner">
                    <span>🌲 О проекте Forest Lounge</span>
                </div>

                {/* Заголовок */}
                <h1 className="text-4xl font-extrabold tracking-tight text-white">
                    Атмосфера алматинского леса в коде
                </h1>

                {/* Текстовые блоки */}
                <div className="space-y-4 text-zinc-300 leading-relaxed text-lg">
                    <p>
                        Этот каталог курсов разработан в рамках семестрового проекта по дисциплине <strong className="text-white">«Advanced Web Technologies»</strong>. В основу интерфейса легла эстетика уютного лаунж-бара <span className="text-emerald-400 font-medium">Forest</span> (Алматы, ул. Гоголя, 74).
                    </p>
                    <p>
                        Проект создан с использованием современного стека: <strong className="text-white">Next.js 16 (App Router)</strong>, серверных компонентов (RSC), статической генерации (<code className="bg-zinc-900 px-2.5 py-1 rounded text-emerald-400 text-sm border border-zinc-800">generateStaticParams</code>) и премиальных стилей Tailwind CSS.
                    </p>
                </div>

                {/* Футер страницы */}
                <div className="pt-6 border-t border-zinc-800/80 flex justify-between items-center text-sm text-zinc-500">
                    <span>Разработано для лабораторного практикума</span>
                    <span className="text-emerald-500/80 font-mono">Next.js 16 • 2026</span>
                </div>
            </div>
        </main>
    );
}