import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 p-8 flex items-center justify-center">
            <div className="max-w-md mx-auto text-center space-y-6 p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 shadow-2xl backdrop-blur-md">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 text-2xl">
                    🌲
                </div>

                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                    Курс не найден
                </h2>

                <p className="text-zinc-400 leading-relaxed">
                    Похоже, этот курс затерялся в чаще лесного лаунжа или ещё не был добавлен в каталог.
                </p>

                <div className="pt-2">
                    <Link
                        href="/courses"
                        className="inline-block w-full bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition duration-200 shadow-lg shadow-emerald-950/50 text-center"
                    >
                        ← Вернуться к каталогу курсов
                    </Link>
                </div>
            </div>
        </main>
    );
}