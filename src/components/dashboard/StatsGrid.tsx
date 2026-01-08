import React from 'react';
import { FileText, CheckCircle, AlertTriangle, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface StatsProps {
    totalDocuments: number;
    averageScore: number;
    compliantCount: number;
    highRiskCount: number;
}

export const StatsGrid: React.FC<StatsProps> = ({
    totalDocuments,
    averageScore,
    compliantCount,
    highRiskCount
}) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalDocuments}</div>
                    <p className="text-xs text-muted-foreground">Analyzed across all time</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Compliance</CardTitle>
                    <Shield className="h-4 w-4 text-teal-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{averageScore}%</div>
                    <p className="text-xs text-muted-foreground">
                        {averageScore >= 80 ? 'Excellent' : averageScore >= 50 ? 'Needs Improvement' : 'Critical'}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Compliant Docs</CardTitle>
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{compliantCount}</div>
                    <p className="text-xs text-muted-foreground">Score ≥ 80%</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">High Risk</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{highRiskCount}</div>
                    <p className="text-xs text-muted-foreground">Contains &gt; 5 risks</p>
                </CardContent>
            </Card>
        </div>
    );
};
