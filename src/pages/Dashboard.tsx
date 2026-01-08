// import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { StatsGrid } from '../components/dashboard/StatsGrid';
import { ViolationsList } from '../components/dashboard/ViolationsList';
import { DocumentList } from '../components/dashboard/DocumentList';
// import type { DocumentAnalysis } from '../types';
import { useData } from '../context/DataContext';

// Mock Data
// const MOCK_DOCS: DocumentAnalysis[] = [
//     {
//         id: '1',
//         user_id: 'u1',
//         file_name: 'Privacy_Policy_2024.pdf',
//         file_type: 'application/pdf',
//         file_size: 1024,
//         language: 'English',
//         status: 'completed',
//         compliance_score: 85,
//         risks_found: 2,
//         created_at: new Date().toISOString(),
//     },
//     {
//         id: '2',
//         user_id: 'u1',
//         file_name: 'Terms_of_Service_v1.docx',
//         file_type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
//         file_size: 2048,
//         language: 'Hindi',
//         status: 'completed',
//         compliance_score: 45,
//         risks_found: 8,
//         created_at: new Date(Date.now() - 86400000).toISOString(),
//     },
//     {
//         id: '3',
//         user_id: 'u1',
//         file_name: 'Vendor_Agreement.txt',
//         file_type: 'text/plain',
//         file_size: 512,
//         language: 'Tamil',
//         status: 'processing',
//         compliance_score: 0,
//         risks_found: 0,
//         created_at: new Date().toISOString(),
//     }
// ];

// const MOCK_VIOLATIONS = [
//     {
//         section: 'Section 43 (Damage to Computer Systems)',
//         documentName: 'Terms_of_Service_v1.docx',
//         severity: 'high' as const,
//         description: 'Clause 5.2 attempts to waive liability for data leakage, which contradicts compensation mandates under Section 43A.'
//     },
//     {
//         section: 'SPDI Rules 2011 (Sensitive Personal Data)',
//         documentName: 'Terms_of_Service_v1.docx',
//         severity: 'high' as const,
//         description: 'Missing explicit consent mechanism for collecting biometric data (facial recognition login).'
//     },
//     {
//         section: 'Section 79 (Intermediary Liability)',
//         documentName: 'Privacy_Policy_2024.pdf',
//         severity: 'medium' as const,
//         description: 'Grievance Officer contact details are not prominently displayed.'
//     }
// ];

export default function Dashboard() {
    const { documents, deleteDocument, violations } = useData();

    // Mock initial violations if empty (for demo purposes)
    const displayViolations = violations.length > 0 ? violations : [
        {
            section: 'Mock Section 43',
            documentName: 'Example_Doc.pdf',
            severity: 'high',
            description: 'This is a placeholder violation because no documents have been analyzed yet.'
        }
    ];

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this analysis?')) {
            deleteDocument(id);
        }
    };

    const totalDocs = documents.length;
    const completedDocs = documents.filter(d => d.status === 'completed');
    const avgScore = completedDocs.length
        ? Math.round(completedDocs.reduce((acc, curr) => acc + curr.compliance_score, 0) / completedDocs.length)
        : 0;
    const compliantCount = completedDocs.filter(d => d.compliance_score >= 80).length;
    const highRiskCount = completedDocs.filter(d => d.risks_found > 5).length;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="text-muted-foreground">Overview of your legal compliance status</p>
                </div>
                <Link to="/analysis">
                    <Button variant="gradient" className="w-full md:w-auto">
                        <Plus className="mr-2 h-4 w-4" />
                        New Analysis
                    </Button>
                </Link>
            </div>

            <StatsGrid
                totalDocuments={totalDocs}
                averageScore={avgScore}
                compliantCount={compliantCount}
                highRiskCount={highRiskCount}
            />

            <ViolationsList violations={displayViolations} />

            <DocumentList documents={documents} onDelete={handleDelete} />
        </div>
    );
}
