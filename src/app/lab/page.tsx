import HorizontalScroll from "@/components/HorizontalScroll";

export default function LabPage() {
    return (
        <main className="bg-black min-h-screen">
            <div className="h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-6xl md:text-9xl font-black text-white mb-4 tracking-tighter">THE LAB</h1>
                    <p className="text-zinc-500 text-xl">Scroll to explore</p>
                </div>
            </div>
            <HorizontalScroll />
            <div className="h-[50vh] flex items-center justify-center border-t border-white/10">
                <p className="text-zinc-500">More research pending...</p>
            </div>
        </main>
    );
}
