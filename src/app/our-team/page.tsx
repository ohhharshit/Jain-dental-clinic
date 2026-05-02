import TeamShowcase from "@/components/ui/team-showcase";

export default function TeamPage() {
    return (
        <main className="min-h-screen py-16 px-4">
            <div className="max-w-6xl mx-auto text-center mb-12">
                <h1 className="text-4xl font-bold text-teal-700">
                    Dental Experts You Can Trust
                </h1>
                <p className="text-gray-500 mt-2 uppercase tracking-widest text-sm">
                    OUR DOCTORS
                </p>
            </div>

            <TeamShowcase />
        </main>
    );
}