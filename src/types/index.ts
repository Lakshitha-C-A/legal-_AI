export interface DocumentAnalysis {
    id: string;
    user_id: string;
    file_name: string;
    file_type: string;
    file_size: number;
    language: string;
    status: 'pending' | 'processing' | 'completed' | 'error';
    compliance_score: number; // 0-100
    risks_found: number;
    created_at: string;
    analysis_result?: AnalysisResult;
}

export interface AnalysisResult {
    documentType: string;
    summary: string;
    applicableRegulations: string[];
    complianceScore: number;
    risks: ComplianceRisk[];
    recommendations: string[];
    explanation: string;
}

export interface ComplianceRisk {
    severity: 'high' | 'medium' | 'low';
    category: string;
    description: string;
    location: string;
    recommendation: string;
}

export interface UserProfile {
    id: string;
    display_name: string | null;
    avatar_url: string | null;
    created_at: string;
}
