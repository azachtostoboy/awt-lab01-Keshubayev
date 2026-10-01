import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type CourseCardProps = {
    id: string;
    title: string;
    description: string;
    credits: number;
    likes: number;
    isElective?: boolean;
};

export default function CourseCard({
                                       id,
                                       title,
                                       description,
                                       credits,
                                       likes,
                                   }: CourseCardProps) {
    return (
        <Link href={`/courses/${id}`} className="block h-full group">
            <Card className="relative overflow-hidden h-full flex flex-col justify-between bg-zinc-950/70 border border-zinc-800/80 rounded-2xl p-6 hover:border-emerald-500/70 hover:shadow-xl hover:shadow-emerald-950/30 transition-all duration-300">
                {/* Мягкий изумрудный подсвет при наведении (как было в вашем оригинале) */}
                <div className="absolute -right-12 -bottom-12 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-500 pointer-events-none" />

                <div>
                    <CardHeader className="p-0 mb-3">
                        <CardTitle className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                            {title}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="p-0">
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                            {description}
                        </p>
                    </CardContent>
                </div>

                {/* Нижняя панель с кредитами и лайками */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80 text-sm mt-auto z-10">
          <span className="text-zinc-400">
            Кредиты: <strong className="text-emerald-400 font-semibold">{credits}</strong>
          </span>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-zinc-300 hover:text-emerald-400 hover:bg-emerald-950/40 rounded-lg px-2.5 transition"
                    >
                        ❤️ <span className="ml-1 font-medium">{likes}</span>
                    </Button>
                </div>
            </Card>
        </Link>
    );
}