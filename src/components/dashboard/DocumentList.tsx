import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Trash2, ExternalLink, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import type { DocumentAnalysis } from '../../types';

interface DocumentListProps {
    documents: DocumentAnalysis[];
    onDelete: (id: string) => void;
}

export const DocumentList: React.FC<DocumentListProps> = ({ documents, onDelete }) => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'high_risk' | 'compliant'>('all');

    const filteredDocs = documents.filter(doc => {
        const matchesSearch = doc.file_name.toLowerCase().includes(search.toLowerCase());
        if (filter === 'all') return matchesSearch;
        if (filter === 'compliant') return matchesSearch && doc.compliance_score >= 80;
        if (filter === 'high_risk') return matchesSearch && (doc.risks_found > 5 || doc.compliance_score < 50);
        return matchesSearch;
    });

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <CardTitle>Recent Analyses</CardTitle>
                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search documents..."
                                className="pl-8"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <select
                            className="px-3 py-2 rounded-md border border-input bg-background text-sm"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value as any)}
                        >
                            <option value="all">All Files</option>
                            <option value="compliant">Compliant</option>
                            <option value="high_risk">High Risk</option>
                        </select>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {filteredDocs.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                        No documents found.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredDocs.map((doc) => (
                            <div
                                key={doc.id}
                                className="flex flex-col md:flex-row items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-secondary/10 transition-colors gap-4"
                            >
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div className={`p-3 rounded-lg ${doc.compliance_score >= 80 ? 'bg-emerald-500/10 text-emerald-500' :
                                        doc.compliance_score >= 50 ? 'bg-amber-500/10 text-amber-500' :
                                            'bg-red-500/10 text-red-500'
                                        }`}>
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{doc.file_name}</h4>
                                        <p className="text-xs text-muted-foreground">
                                            {new Date(doc.created_at).toLocaleDateString()} • {doc.language}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                    <div className="text-right">
                                        <div className="font-bold">{doc.compliance_score}%</div>
                                        <div className="text-xs text-muted-foreground">Score</div>
                                    </div>

                                    <div className="text-right">
                                        <div className="font-bold text-red-500">{doc.risks_found}</div>
                                        <div className="text-xs text-muted-foreground">Risks</div>
                                    </div>

                                    <Badge variant={doc.status === 'completed' ? 'outline' : 'secondary'}>
                                        {doc.status}
                                    </Badge>

                                    <div className="flex items-center gap-2">
                                        <Link to={`/analysis?id=${doc.id}`}>
                                            <Button variant="ghost" size="icon">
                                                <ExternalLink className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-500/10" onClick={() => onDelete(doc.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
