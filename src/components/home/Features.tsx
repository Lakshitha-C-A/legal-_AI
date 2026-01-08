import { motion } from 'framer-motion';

import { Brain, Globe, ShieldAlert, FileSearch } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';

const features = [
    {
        icon: Brain,
        title: "AI-Powered Analysis",
        description: "Trained on RBI Guidelines, IT Act 2000, and DPDPA 2023 to detect non-compliance."
    },
    {
        icon: Globe,
        title: "Multi-Language Support",
        description: "Analyze documents in 10+ Indian languages including Hindi, Tamil, Bengali, and Marathi."
    },
    {
        icon: ShieldAlert,
        title: "Risk Detection",
        description: "Get detailed risk assessments categorized by severity (High, Medium, Low) with actionable fixes."
    },
    {
        icon: FileSearch,
        title: "Section Mapping",
        description: "Automatically maps clauses in your privacy policy to specific legal and financial regulations."
    }
];

export const Features = () => {
    return (
        <section id="features" className="py-24 bg-secondary/20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features for Legal Clarity</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Everything you need to ensure your digital platforms comply with India's evolving data laws.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full border-teal-500/10 hover:border-teal-500/30 transition-colors">
                                <CardHeader>
                                    <div className="h-12 w-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-4">
                                        <feature.icon className="h-6 w-6 text-teal-500" />
                                    </div>
                                    <CardTitle>{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base">{feature.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
