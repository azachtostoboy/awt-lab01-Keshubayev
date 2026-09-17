export default function Loading() {
    return (
        <main className="min-h-[calc(100vh-73px)] bg-zinc-950 text-zinc-100 p-8 flex items-center justify-center">
            <div className="text-center space-y-4">
                <div className="inline-block w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin shadow-lg shadow-emerald-500/20"></div>
                <p className="text-zinc-400 text-lg tracking-wide font-medium">
                    Загрузка курса в лаунже Forest... 🍃
                </p>
            </div>
        </main>
    );
}