import type { Metadata } from "next";
import { Phone, CheckCircle, Users, FileText, Zap, Settings } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Learn about V Smile Dental Care's step-by-step patient treatment process — from appointment booking to follow-up care in Meerut.",
};

const steps = [
  {
    number: 1,
    title: "Schedule Appointment",
    description: "Book your visit easily via phone or clinic visit.",
    icon: Phone,
  },
  {
    number: 2,
    title: "Detailed Examination",
    description: "Comprehensive oral checkup with modern equipment.",
    icon: CheckCircle,
  },
  {
    number: 3,
    title: "Consultation",
    description: "Discuss your concerns and get clear guidance.",
    icon: Users,
  },
  {
    number: 4,
    title: "Treatment Planning",
    description: "Personalized plan tailored to your needs.",
    icon: FileText,
  },
  {
    number: 5,
    title: "Treatment Execution",
    description: "Painless procedures including single-sitting RCT and cosmetic dentistry.",
    icon: Zap,
  },
  {
    number: 6,
    title: "Follow-up Care",
    description: "Aftercare support and long-term oral health guidance.",
    icon: Settings,
  },
];

export default function OurProcessPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
            Your Path to a Healthier Smile{" "}
            <span className="text-teal-700">– Step by Step</span>
          </h1>
          <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            At V Smile Dental Care, Meerut, we provide painless, modern dental treatments
            using advanced technology and imported materials from Germany and Japan.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <div
              key={number}
              className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center text-center
                         transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              {/* Step number badge */}
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600 mb-3">
                Step {number}
              </span>

              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full bg-teal-700 flex items-center justify-center mb-5 shadow-md">
                <Icon size={26} strokeWidth={2} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}