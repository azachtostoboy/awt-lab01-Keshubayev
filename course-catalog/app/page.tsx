import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-8 relative overflow-hidden">
            {/* Атмосферные световые акценты (лесной свежий мх + янтарный свет лаунжа) */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-10 right-10 w-72 h-72 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-3xl mx-auto text-center relative z-10 space-y-6">
                {/* Бейдж в стиле концепта Forest */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 text-sm font-medium tracking-wide shadow-inner">
                    <span>🌲 Forest Lounge Concept</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Алматы, ул. Гоголя, 74</span>
                </div>

                {/* Главный заголовок */}
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                    Advanced Web <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-200">Forest Catalog</span>
                </h1>

                {/* Описание */}
                <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
                    Окунись в атмосферу первобытного леса и премиального лаунжа прямо в сердце Алматы. Исследуй каталог учебных курсов в новом стильном исполнении.
                </p>

                {/* Кнопки действий */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/courses"
                        className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-emerald-950/50 hover:from-emerald-500 hover:to-emerald-600 hover:scale-[1.02] active:scale-[0.98] transition duration-200 border border-emerald-500/30 text-center"
                    >
                        В каталог курсов 🍃
                    </Link>
                    <Link
                        href="/about"
                        className="w-full sm:w-auto bg-zinc-900/80 text-zinc-300 px-8 py-4 rounded-xl font-semibold border border-zinc-800 hover:bg-zinc-800 hover:text-white transition duration-200 text-center"
                    >
                        О проекте
                    </Link>
                </div>
            </div>
        </main>
    );
}