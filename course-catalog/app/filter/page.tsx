import { ElectiveFilter } from "@/components/ElectiveFilter";

export default function FilterPage() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-extrabold text-white mb-6">Course filter</h1>
            <ElectiveFilter />
        </main>
    );
}