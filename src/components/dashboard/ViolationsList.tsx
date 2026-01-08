import React from 'react';
import { Download, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import jsPDF from 'jspdf';
import { Button } from '../ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';

// Mock data type for violations
interface Violation {
    section: string;
    documentName: string;
    severity: 'high' | 'medium' | 'low';
    description: string;
}

interface ViolationsListProps {
    violations: Violation[];
}

export const ViolationsList: React.FC<ViolationsListProps> = ({ violations }) => {
    const [isOpen, setIsOpen] = React.useState(true);

    // Group violations by section
    const groupedViolations = violations.reduce((acc, curr) => {
        if (!acc[curr.section]) acc[curr.section] = [];
        acc[curr.section].push(curr);
        return acc;
    }, {} as Record<string, Violation[]>);

    const downloadPDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(20, 184, 166); // Teal color
        doc.text('LegalComply AI - Compliance Report', 14, 22);

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

        let y = 45;

        // Violations Loop
        // Violations Loop
        Object.entries(groupedViolations).forEach(([section, items]) => {
            // Section Header
            doc.setFontSize(14);
            doc.setTextColor(0);
            doc.text(section, 14, y);
            y += 10;

            doc.setFontSize(10);
            items.forEach((item) => {
                const isHigh = item.severity === 'high';

                // Highlight High Risk in Red
                if (isHigh) {
                    doc.setTextColor(239, 68, 68); // Red
                } else if (item.severity === 'medium') {
                    doc.setTextColor(245, 158, 11); // Amber
                } else {
                    doc.setTextColor(59, 130, 246); // Blue
                }

                const text = `[${item.severity.toUpperCase()}] ${item.documentName}: ${item.description}`;
                const splitText = doc.splitTextToSize(text, 180);
                doc.text(splitText, 14, y);
                y += splitText.length * 5 + 5;

                // Page break check (simplified)
                if (y > 270) {
                    doc.addPage();
                    y = 20;
                }
            });
            y += 5;
        });

        // Footer
        const pageCount = doc.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.text('Page ' + String(i) + ' of ' + String(pageCount), 190, 290, { align: 'right' });
        }

        doc.save('compliance-report.pdf');
    };

    return (
        <Card className="mb-8 border-l-4 border-l-red-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    Critical IT Act Violations
                </CardTitle>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); downloadPDF(); }}>
                        <Download className="h-4 w-4 mr-2" />
                        Export Report
                    </Button>
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
            </CardHeader>

            {isOpen && (
                <CardContent>
                    <ScrollArea className="h-[300px] w-full pr-4">
                        <div className="space-y-6">
                            {Object.entries(groupedViolations).map(([section, items]) => (
                                <div key={section}>
                                    <h4 className="font-semibold text-teal-500 mb-2 py-1 border-b border-border">{section}</h4>
                                    <ul className="space-y-3">
                                        {items.map((item, idx) => (
                                            <li key={idx} className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 p-3 rounded-lg bg-secondary/30">
                                                <div>
                                                    <p className="font-medium text-sm">{item.documentName}</p>
                                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                                </div>
                                                <Badge variant={item.severity === 'high' ? 'destructive' : item.severity === 'medium' ? 'warning' : 'default'}>
                                                    {item.severity}
                                                </Badge>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </CardContent>
            )}
        </Card>
    );
};
