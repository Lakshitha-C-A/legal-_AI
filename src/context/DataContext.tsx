import React, { createContext, useContext, useEffect, useState } from 'react';
import type { DocumentAnalysis, AnalysisResult } from '../types';

// Extended type to include detailed result in the document record for viewing later
export interface ExtendedDocumentAnalysis extends DocumentAnalysis {
    fullResult?: AnalysisResult;
}

interface DataContextType {
    documents: ExtendedDocumentAnalysis[];
    addDocument: (doc: ExtendedDocumentAnalysis) => void;
    deleteDocument: (id: string) => void;
    getDocument: (id: string) => ExtendedDocumentAnalysis | undefined;
    violations: any[]; // Aggregated violations
}

const DataContext = createContext<DataContextType>({
    documents: [],
    addDocument: () => { },
    deleteDocument: () => { },
    getDocument: () => undefined,
    violations: [],
});

export const useData = () => useContext(DataContext);

// Initial Mock Data to populate if empty
const INITIAL_MOCK_DOCS: ExtendedDocumentAnalysis[] = [
    {
        id: '1',
        user_id: 'u1',
        file_name: 'Privacy_Policy_2024.pdf',
        file_type: 'application/pdf',
        file_size: 1024,
        language: 'English',
        status: 'completed',
        compliance_score: 85,
        risks_found: 2,
        created_at: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
        fullResult: {
            documentType: "Privacy Policy",
            summary: "Good compliance overall, minor issues with new DPDPA alignment.",
            applicableRegulations: ["IT Act 2000", "DPDPA 2023"],
            complianceScore: 85,
            risks: [
                { severity: 'low', category: 'Format', description: 'Font size small', location: 'Page 1', recommendation: 'Increase size' },
                { severity: 'medium', category: 'Contact', description: 'Email outdated', location: 'Footer', recommendation: 'Update email' }
            ],
            recommendations: ["Update contact email"],
            explanation: "Analysis complete."
        }
    },
    {
        id: '2',
        user_id: 'u1',
        file_name: 'Terms_of_Service_v1.docx',
        file_type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        file_size: 2048,
        language: 'Hindi',
        status: 'completed',
        compliance_score: 45,
        risks_found: 8,
        created_at: new Date(Date.now() - 86400000).toISOString(),
    }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [documents, setDocuments] = useState<ExtendedDocumentAnalysis[]>([]);

    // Load from local storage on mount
    useEffect(() => {
        const stored = localStorage.getItem('legal_comply_docs');
        if (stored) {
            setDocuments(JSON.parse(stored));
        } else {
            setDocuments(INITIAL_MOCK_DOCS);
            localStorage.setItem('legal_comply_docs', JSON.stringify(INITIAL_MOCK_DOCS));
        }
    }, []);

    // Sync to local storage on change
    useEffect(() => {
        if (documents.length > 0) {
            localStorage.setItem('legal_comply_docs', JSON.stringify(documents));
        }
    }, [documents]);

    const addDocument = (doc: ExtendedDocumentAnalysis) => {
        setDocuments(prev => [doc, ...prev]);
    };

    const deleteDocument = (id: string) => {
        setDocuments(prev => prev.filter(d => d.id !== id));
    };

    const getDocument = (id: string) => {
        return documents.find(d => d.id === id);
    };

    // Aggregate violations from all documents for the Dashboard view
    const violations = documents.flatMap(doc =>
        doc.fullResult?.risks?.map(risk => ({
            section: risk.category || 'General',
            documentName: doc.file_name,
            severity: risk.severity,
            description: risk.description
        })) || []
    );

    return (
        <DataContext.Provider value={{ documents, addDocument, deleteDocument, getDocument, violations }}>
            {children}
        </DataContext.Provider>
    );
};
