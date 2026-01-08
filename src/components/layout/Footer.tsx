import { ShieldCheck } from 'lucide-react';


export const Footer = () => {
    return (
        <footer className="bg-background border-t border-border py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-6 w-6 text-teal-500" />
                            <span className="text-lg font-bold">LegalComply AI</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Simplifying legal compliance with Indian IT laws using advanced AI analysis.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:text-teal-400">Features</a></li>
                            <li><a href="#" className="hover:text-teal-400">Security</a></li>
                            <li><a href="#" className="hover:text-teal-400">Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:text-teal-400">Documentation</a></li>
                            <li><a href="#" className="hover:text-teal-400">API Reference</a></li>
                            <li><a href="#" className="hover:text-teal-400">Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:text-teal-400">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-teal-400">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} LegalComply AI. All rights reserved.
                </div>
            </div>
        </footer>
    );
};
