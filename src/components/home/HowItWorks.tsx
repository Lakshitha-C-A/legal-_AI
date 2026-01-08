import { Upload, Cpu, CheckCircle, FileText } from 'lucide-react';


const steps = [
    {
        icon: Upload,
        title: "Upload Document",
        description: "Drag & drop your Privacy Policy, ToS, or Vendor Agreement (PDF, DOCX, TXT)."
    },
    {
        icon: Cpu,
        title: "AI Analysis",
        description: "Our AI scans the text against IT Act 2000 & DPDPA 2023 frameworks."
    },
    {
        icon: CheckCircle,
        title: "Review Risks",
        description: "See a detailed breakdown of compliance gaps and high-risk clauses."
    },
    {
        icon: FileText,
        title: "Get Recommendations",
        description: "Download a comprehensive report with actionable fixes."
    }
];

export const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
                    <p className="text-muted-foreground">
                        From upload to compliance in four simple steps.
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-teal-500/0 via-teal-500/30 to-teal-500/0 z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-background border-4 border-secondary flex items-center justify-center mb-6 shadow-xl relative">
                                    <div className="w-20 h-20 rounded-full bg-teal-500/10 flex items-center justify-center">
                                        <step.icon className="h-8 w-8 text-teal-500" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-muted-foreground">
                                        {index + 1}
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                                <p className="text-muted-foreground text-sm px-4">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
