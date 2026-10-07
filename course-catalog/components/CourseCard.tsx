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
        <Link href={`/courses/${id}`} className="group block h-full">
            <Card className="relative overflow-hidden h-full flex flex-col justify-between bg-zinc-950/70 border border-zinc-800/80 rounded-2xl p-6 transition-all duration-300 group-hover:border-emerald-500 group-hover:shadow-2xl group-hover:shadow-emerald-950/50 group-hover:-translate-y-1">
                {/* Изумрудный неоновый подсвет при наведении */}
                <div className="absolute -right-12 -bottom-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/25 transition-all duration-500 pointer-events-none" />

                <div>
                    <CardHeader className="p-0 mb-3">
                        <CardTitle className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors duration-200">
                            {title}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="p-0">
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                            {description}
                        </p>
                    </CardContent>
                </div>

                {/* Нижняя панель */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80 text-sm mt-auto z-10">
          <span className="text-zinc-400">
            Кредиты: <strong className="text-emerald-400 font-semibold">{credits}</strong>
          </span>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-zinc-300 hover:text-emerald-400 hover:bg-emerald-950/60 border border-transparent hover:border-emerald-800/40 rounded-lg px-2.5 transition"
                    >
                        ❤️ <span className="ml-1 font-medium">{likes}</span>
                    </Button>
                </div>
            </Card>
        </Link>
    );
}