import { Link } from 'react-router-dom';

import { motion } from 'framer-motion';
import { FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';

export const Hero = () => {
    return (
        <section className="relative pt-20 pb-32 overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-500 text-sm font-medium mb-6 border border-teal-500/20">
                        <ShieldCheck className="w-4 h-4" />
                        <span>AI-Powered Legal Compliance</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        Understand <br />
                        <span className="gradient-teal bg-clip-text text-transparent">FinTech Regulations</span> Clearly
                    </h1>

                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                        Instantly analyze your legal documents for compliance with RBI guidelines, IT Act 2000, and DPDPA 2023 using advanced AI.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/analysis">
                            <Button size="lg" variant="gradient" className="text-lg px-8 h-14 w-full sm:w-auto">
                                <FileText className="mr-2 h-5 w-5" />
                                Analyze Document
                            </Button>
                        </Link>
                        <Link to="/how-it-works">
                            <Button size="lg" variant="outline" className="text-lg px-8 h-14 w-full sm:w-auto">
                                How It Works <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
