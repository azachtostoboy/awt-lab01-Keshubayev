import Link from "next/link";

type CourseCardProps = {
    id: string;
    title: string;
    description: string;
    credits: number;
    likes: number;
};

export default function CourseCard({
                                       id,
                                       title,
                                       description,
                                       credits,
                                       likes,
                                   }: CourseCardProps) {
    return (
        <Link
            href={`/courses/${id}`}
            className="group block bg-zinc-950/60 border border-zinc-800/80 rounded-2xl p-6 hover:border-emerald-500/50 hover:bg-zinc-900/80 transition-all duration-300 shadow-xl shadow-black/40 relative overflow-hidden"
        >
            {/* Мягкий подсвет при наведении */}
            <div className="absolute -right-12 -bottom-12 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all pointer-events-none"></div>

            <h2 className="text-2xl font-semibold mb-2 text-zinc-100 group-hover:text-emerald-400 transition-colors">
                {title}
            </h2>
            <p className="text-zinc-400 mb-6 line-clamp-2">{description}</p>

            <div className="flex justify-between items-center text-sm pt-4 border-t border-zinc-800/60">
                <span className="text-zinc-400">Кредиты: <strong className="text-emerald-400">{credits}</strong></span>
                <span className="flex items-center gap-1.5 text-amber-400/90 bg-amber-950/30 px-3 py-1 rounded-full border border-amber-900/30">
          <span>❤</span>
          <span>{likes}</span>
        </span>
            </div>
        </Link>
    );
}