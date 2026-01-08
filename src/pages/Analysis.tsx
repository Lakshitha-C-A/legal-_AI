import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Upload, Loader2, Download, ShieldAlert } from 'lucide-react';

import { Button } from '../components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from '../components/ui/card';
import { Badge } from '../components/ui/badge';

import type { AnalysisResult } from '../types';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

import jsPDF from 'jspdf';
import { CompliancePieChart } from '../components/analysis/CompliancePieChart';
import { translations, getTranslatedRisks } from '../lib/translations';

const LANGUAGES = [
    'English',
    'Hindi',
    'Tamil (தமிழ்)',
    'Bengali',
    'Telugu',
    'Marathi',
    'Gujarati',
    'Kannada',
    'Malayalam',
    'Punjabi'
];

export default function Analysis() {
    const [searchParams] = useSearchParams();
    const viewId = searchParams.get('id');

    const [file, setFile] = useState<File | null>(null);
    const [language, setLanguage] = useState('English');
    const [status, setStatus] =
        useState<'idle' | 'uploading' | 'analyzing' | 'completed'>('idle');
    const [result, setResult] = useState<AnalysisResult | null>(null);

    const { addDocument, getDocument } = useData();
    const { user } = useAuth();

    useEffect(() => {
        if (viewId) {
            const existingDoc = getDocument(viewId);
            if (existingDoc?.fullResult) {
                setResult(existingDoc.fullResult);
                setStatus('completed');
            }
        }
    }, [viewId, getDocument]);

    const [isDragging, setIsDragging] = useState(false);
    const [showHighRiskAlert, setShowHighRiskAlert] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files?.[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;

        setStatus('uploading');
        await new Promise((r) => setTimeout(r, 1500));

        setStatus('analyzing');
        await new Promise((r) => setTimeout(r, 3000));

        // Get translations for selected language
        const lang = translations[language as keyof typeof translations] || translations.English;
        const translatedRisks = getTranslatedRisks(language);

        const mockResult: AnalysisResult = {
            documentType: lang.documentType,
            summary: lang.summary,
            applicableRegulations: [
                'IT Act 2000',
                'SPDI Rules 2011',
                'DPDPA 2023',
                'Companies Act 2013',
                'Consumer Protection Act 2019',
                'RBI Guidelines for Fintech',
                'Startup India Registration Requirements',
                'SEBI Regulations (if applicable)',
                'Payment and Settlement Systems Act 2007'
            ],
            complianceScore: 62,
            risks: [
                ...translatedRisks,
                {
                    severity: 'medium',
                    category: language === 'Hindi'
                        ? 'मध्यस्थ देयता (आईटी अधिनियम धारा 79)'
                        : language === 'Tamil (தமிழ்)'
                            ? 'இடைத்தரகர் பொறுப்பு (IT சட்டம் பிரிவு 79)'
                            : 'Intermediary Liability (IT Act Section 79)',
                    description: language === 'Hindi'
                        ? 'शिकायत अधिकारी संपर्क विवरण गायब हैं या प्रमुखता से प्रदर्शित नहीं हैं।'
                        : language === 'Tamil (தமிழ்)'
                            ? 'குறைதீர்ப்பு அதிகாரி தொடர்பு விவரங்கள் இல்லை அல்லது முக்கியமாக காட்டப்படவில்லை।'
                            : 'Grievance Officer contact details are missing or not prominently displayed.',
                    location: language === 'Hindi'
                        ? 'फुटर / संपर्क अनुभाग'
                        : language === 'Tamil (தமிழ்)'
                            ? 'அடிக்குறிப்பு / தொடர்பு பிரிவு'
                            : 'Footer / Contact Section',
                    recommendation: language === 'Hindi'
                        ? 'आईटी नियम 2021 धारा 79 के अनुसार शिकायत अधिकारी का नाम, पदनाम और संपर्क (ईमेल/फोन) जोड़ें।'
                        : language === 'Tamil (தமிழ்)'
                            ? 'IT விதிகள் 2021 பிரிவு 79 படி குறை தீர்ப்பு அதிகாரி பெயர், பதவி மற்றும் தொடர்பு (மின்னஞ்சல்/தொலைபேசி) சேர்க்கவும்.'
                            : 'Add Grievance Officer name, designation, and contact (email/phone) as per IT Rules 2021 Section 79.'
                },
                {
                    severity: 'medium',
                    category: language === 'Hindi'
                        ? 'डेटा प्रतिधारण (SPDI नियम)'
                        : language === 'Tamil (தமிழ்)'
                            ? 'தரவு தக்கவைப்பு (SPDI விதிகள்)'
                            : 'Data Retention (SPDI Rules)',
                    description: language === 'Hindi'
                        ? 'कोई निर्दिष्ट डेटा प्रतिधारण अवधि या उपयोगकर्ता के विलोपन/डेटा पोर्टेबिलिटी का अधिकार नहीं।'
                        : language === 'Tamil (தமிழ்)'
                            ? 'குறிப்பிட்ட தரவு தக்கவைப்பு காலம் அல்லது பயனர் நீக்குதல்/தரவு பெயர்ச்சி உரிமை இல்லை।'
                            : 'No specified data retention period or user right to erasure/data portability.',
                    location: language === 'Hindi'
                        ? 'धारा 4.2 - डेटा उपयोग'
                        : language === 'Tamil (தமிழ்)'
                            ? 'பிரிவு 4.2 - தரவு பயன்பாடு'
                            : 'Section 4.2 - Data Usage',
                    recommendation: language === 'Hindi'
                        ? 'स्पष्ट प्रतिधारण समयसीमा परिभाषित करें और GDPR/DPDPA सिद्धांतों के अनुसार "भूलने का अधिकार" लागू करें।'
                        : language === 'Tamil (தமிழ்)'
                            ? 'தெளிவான தக்கவைப்பு காலக்கெடுவை வரையறுக்கவும் மற்றும் GDPR/DPDPA கொள்கைகளின்படி "மறக்கப்படுவதற்கான உரிமை" செயல்படுத்தவும்.'
                            : 'Define clear retention timelines and implement "Right to be Forgotten" as per GDPR/DPDPA principles.'
                },
                {
                    severity: 'low',
                    category: language === 'Hindi'
                        ? 'स्टार्टअप अनुपालन (कंपनी अधिनियम 2013)'
                        : language === 'Tamil (தமிழ்)'
                            ? 'ஸ்டார்ட்அப் இணக்கம் (நிறுவனங்கள் சட்டம் 2013)'
                            : 'Startup Compliance (Companies Act 2013)',
                    description: language === 'Hindi'
                        ? 'पंजीकृत स्टार्टअप के लिए: कंपनी पंजीकरण विवरण (CIN/LLPIN) का खुलासा गायब है।'
                        : language === 'Tamil (தமிழ்)'
                            ? 'பதிவு செய்யப்பட்ட ஸ்டார்ட்அப்களுக்கு: நிறுவன பதிவு விவரங்கள் (CIN/LLPIN) வெளிப்படுத்தல் இல்லை.'
                            : 'For registered startups: Missing disclosure of company registration details (CIN/LLPIN).',
                    location: language === 'Hindi'
                        ? 'हमारे बारे में / कानूनी इकाई'
                        : language === 'Tamil (தமிழ்)'
                            ? 'எங்களைப் பற்றி / சட்ட நிறுவனம்'
                            : 'About Us / Legal Entity',
                    recommendation: language === 'Hindi'
                        ? 'कंपनी अधिनियम आवश्यकताओं के अनुसार कॉर्पोरेट पहचान संख्या (CIN) और पंजीकृत कार्यालय पता शामिल करें।'
                        : language === 'Tamil (தமிழ்)'
                            ? 'நிறுவனங்கள் சட்டத் தேவைகளின்படி கார்ப்பரேட் அடையாள எண் (CIN) மற்றும் பதிவு செய்யப்பட்ட அலுவலக முகவரியை சேர்க்கவும்.'
                            : 'Include Corporate Identification Number (CIN) and registered office address as per Companies Act requirements.'
                }
            ],
            recommendations: [
                'Add explicit user consent mechanisms for DPDPA 2023 compliance',
                'Include Grievance Officer details prominently',
                'Revise liability clauses to align with Consumer Protection Act 2019',
                'Add data retention and deletion policies',
                'Include company registration details (CIN/LLPIN)',
                'Add RBI/PCI-DSS compliance statements for payment processing',
                'Implement clear dispute resolution mechanisms'
            ],
            explanation: lang.analysisComplete
        };

        setResult(mockResult);
        setStatus('completed');

        // Check for high-risk issues and trigger alert
        const highRiskCount = mockResult.risks.filter(r => r.severity === 'high').length;
        if (highRiskCount > 0) {
            setShowHighRiskAlert(true);
        }

        const newDoc = {
            id: crypto.randomUUID(),
            user_id: user?.id || 'anon',
            file_name: file.name,
            file_type: file.type || 'text/plain',
            file_size: file.size,
            language,
            status: 'completed' as const,
            compliance_score: mockResult.complianceScore,
            risks_found: mockResult.risks.length,
            created_at: new Date().toISOString(),
            fullResult: mockResult
        };

        addDocument(newDoc);
    };

    const reset = () => {
        setFile(null);
        setResult(null);
        setStatus('idle');
        window.history.pushState({}, '', '/analysis');
    };

    const downloadPDF = () => {
        if (!result) return;

        const doc = new jsPDF();

        // Title
        doc.setFontSize(22);
        doc.setTextColor(20, 184, 166); // Teal
        doc.text('Compliance Analysis Report', 14, 20);

        // Document Info
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 28);
        doc.text(`File: ${file?.name || 'Unknown'}`, 14, 33);
        doc.text(`Language: ${language}`, 14, 38);

        // Compliance Score
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text('Compliance Score:', 14, 50);

        const score = result.complianceScore;
        // Color based on score
        if (score >= 80) doc.setTextColor(34, 197, 94); // Green
        else if (score >= 50) doc.setTextColor(251, 146, 60); // Orange
        else doc.setTextColor(239, 68, 68); // Red

        doc.setFontSize(24);
        doc.text(`${score}/100`, 60, 50);

        // Risk Summary
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        const highRisks = result.risks.filter(r => r.severity === 'high').length;
        const medRisks = result.risks.filter(r => r.severity === 'medium').length;
        const lowRisks = result.risks.filter(r => r.severity === 'low').length;

        doc.text(`Total Risks: ${result.risks.length}`, 14, 60);

        // High Risk in RED
        doc.setTextColor(239, 68, 68);
        doc.text(`● High: ${highRisks}`, 14, 67);

        // Medium Risk in ORANGE
        doc.setTextColor(251, 146, 60);
        doc.text(`● Medium: ${medRisks}`, 50, 67);

        // Low Risk in YELLOW
        doc.setTextColor(234, 179, 8);
        doc.text(`● Low: ${lowRisks}`, 90, 67);

        // Detected Risks Section
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text('Detected Risks:', 14, 80);

        let y = 88;
        result.risks.forEach((risk, index) => {
            // Set color based on severity
            if (risk.severity === 'high') {
                doc.setFillColor(239, 68, 68); // Red
                doc.setTextColor(255, 255, 255); // White text
            } else if (risk.severity === 'medium') {
                doc.setFillColor(251, 146, 60); // Orange
                doc.setTextColor(255, 255, 255);
            } else {
                doc.setFillColor(234, 179, 8); // Yellow
                doc.setTextColor(0, 0, 0); // Black text
            }

            // Risk severity badge
            doc.roundedRect(14, y - 4, 25, 6, 1, 1, 'F');
            doc.setFontSize(8);
            doc.text(risk.severity.toUpperCase(), 16, y);

            // Risk details
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            const categoryText = doc.splitTextToSize(`${index + 1}. ${risk.category}`, 170);
            doc.text(categoryText, 42, y);
            y += 6;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            const descText = doc.splitTextToSize(risk.description, 175);
            doc.text(descText, 14, y);
            y += descText.length * 5;

            doc.setTextColor(100, 100, 100);
            doc.text(`Location: ${risk.location}`, 14, y);
            y += 5;

            doc.setTextColor(20, 184, 166); // Teal
            doc.setFont('helvetica', 'italic');
            const recText = doc.splitTextToSize(`→ ${risk.recommendation}`, 175);
            doc.text(recText, 14, y);
            y += recText.length * 5 + 8;

            // Add new page if needed
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
        });

        // Add watermark
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text('Generated by LegalComply AI', 14, 285);

        doc.save(`${file?.name.split('.')[0]}_Compliance_Report.pdf`);
    };

    const exportToJSON = () => {
        if (!result || !file) return;

        const exportData = {
            fileName: file.name,
            fileSize: file.size,
            fileType: file.type,
            language: language,
            analysisDate: new Date().toISOString(),
            result: result
        };

        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${file.name.split('.')[0]}_analysis.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Document Analysis</h1>
                    <p className="text-muted-foreground">
                        Scan legal documents for IT Act compliance
                    </p>
                </div>
                {status === 'completed' && (
                    <Button variant="outline" onClick={reset}>
                        Scan Another File
                    </Button>
                )}
            </div>

            {status !== 'completed' && (
                <div className="space-y-6">
                    {/* Language Selection - Separate Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Select Analysis Language</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <select
                                className="w-full border border-input bg-background rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-teal-500"
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                            >
                                {LANGUAGES.map((l) => (
                                    <option key={l} value={l}>{l}</option>
                                ))}
                            </select>
                        </CardContent>
                    </Card>

                    {/* File Upload - Drag and Drop Zone */}
                    <Card
                        className={`border-dashed border-2 transition-colors ${isDragging
                            ? 'border-teal-500 bg-teal-500/10'
                            : file
                                ? 'border-teal-500/50 bg-teal-500/5'
                                : 'border-border'
                            }`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <CardContent className="py-12 text-center">
                            {status === 'idle' ? (
                                <>
                                    <Upload className={`mx-auto h-12 w-12 mb-4 ${isDragging ? 'text-teal-400 animate-bounce' : 'text-teal-500'
                                        }`} />

                                    {file ? (
                                        <div className="space-y-4">
                                            <div className="bg-secondary/50 rounded-lg p-4 max-w-md mx-auto">
                                                <p className="font-medium text-teal-400">Selected File:</p>
                                                <p className="text-sm text-muted-foreground mt-1">{file.name}</p>
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {(file.size / 1024).toFixed(2)} KB
                                                </p>
                                            </div>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setFile(null)}
                                            >
                                                Remove File
                                            </Button>
                                        </div>
                                    ) : (
                                        <>
                                            <h3 className="text-lg font-semibold mb-2">
                                                {isDragging ? 'Drop your file here' : 'Upload Document'}
                                            </h3>
                                            <p className="text-muted-foreground mb-6">
                                                Drag and drop your file here, or click to browse
                                            </p>

                                            <input
                                                type="file"
                                                className="hidden"
                                                id="file-upload"
                                                onChange={handleFileChange}
                                                accept=".pdf,.docx,.txt,.jpg,.jpeg,.png"
                                            />

                                            <Button
                                                variant="gradient"
                                                className="cursor-pointer"
                                                onClick={() => document.getElementById('file-upload')?.click()}
                                                type="button"
                                            >
                                                <Upload className="mr-2 h-4 w-4" />
                                                Select File
                                            </Button>

                                            <p className="text-xs text-muted-foreground mt-4">
                                                Supported formats: PDF, DOCX, TXT, JPG, PNG
                                            </p>
                                        </>
                                    )}
                                </>
                            ) : (
                                <>
                                    <Loader2 className="animate-spin mx-auto h-10 w-10 mb-4" />
                                    <p>
                                        {status === 'uploading'
                                            ? 'Uploading...'
                                            : 'Analyzing document...'}
                                    </p>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>
            )}

            {file && status === 'idle' && (
                <div className="text-center mt-4">
                    <Button onClick={handleAnalyze} variant="gradient">
                        Start Analysis
                    </Button>
                </div>
            )}

            {status === 'completed' && result && (
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Summary</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{result.summary}</p>
                        </CardContent>
                    </Card>

                    {/* Compliance Score Visualization */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Compliance Score</CardTitle>
                        </CardHeader>
                        <CardContent className="flex justify-center py-6">
                            <CompliancePieChart score={result.complianceScore} size={220} />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Detected Risks</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {result.risks.map((risk, i) => (
                                <div key={i} className="border-l-4 pl-4">
                                    <Badge
                                        variant={
                                            risk.severity === 'high'
                                                ? 'destructive'
                                                : risk.severity === 'medium'
                                                    ? 'secondary'
                                                    : 'default'
                                        }
                                    >
                                        {risk.severity.toUpperCase()}
                                    </Badge>
                                    <p className="font-medium">{risk.category}</p>
                                    <p className="text-muted-foreground">{risk.description}</p>
                                    <p className="text-sm mt-1">
                                        ✔ {risk.recommendation}
                                    </p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button onClick={downloadPDF} variant="gradient" className="w-full">
                            <Download className="mr-2 h-4 w-4" />
                            Download PDF Report
                        </Button>
                        <Button onClick={exportToJSON} variant="outline" className="w-full">
                            <Download className="mr-2 h-4 w-4" />
                            Export as JSON
                        </Button>
                    </div>
                </div>
            )}

            {/* High Risk Alert Modal */}
            {showHighRiskAlert && result && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <Card className="w-full max-w-md border-red-500 shadow-2xl animate-in fade-in zoom-in duration-300">
                        <CardHeader className="border-b border-red-500/20 bg-red-500/10">
                            <div className="flex items-center gap-4">
                                <div className="bg-red-500 p-3 rounded-full animate-pulse">
                                    <ShieldAlert className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <CardTitle className="text-xl text-red-500">Critical Compliance Issues Detected!</CardTitle>
                                    <p className="text-sm text-muted-foreground mt-1">Immediate action required</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <p className="text-lg mb-4">
                                The analysis has identified{' '}
                                <span className="font-bold text-red-500">
                                    {result.risks.filter(r => r.severity === 'high').length} high-severity risks
                                </span>{' '}
                                in your document.
                            </p>
                            <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 mb-4">
                                <p className="text-sm font-medium mb-2">High-Risk Areas:</p>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    {result.risks
                                        .filter(r => r.severity === 'high')
                                        .map((risk, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-red-500 mt-0.5">●</span>
                                                <span>{risk.category}</span>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                These issues may expose your startup/company to significant legal and financial risks.
                                Please review the detailed report for recommended actions.
                            </p>
                        </CardContent>
                        <div className="p-6 pt-0 flex gap-3">
                            <Button
                                variant="destructive"
                                onClick={() => setShowHighRiskAlert(false)}
                                className="flex-1"
                            >
                                View Full Report
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setShowHighRiskAlert(false)}
                            >
                                Dismiss
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
