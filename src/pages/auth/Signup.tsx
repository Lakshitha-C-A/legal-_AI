import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, User, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardHeader, CardContent, CardDescription, CardFooter } from '../../components/ui/card';

export default function Signup() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    // Get signUp from useAuth
    const { signUp } = useAuth();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { data, error } = await signUp(email, password, { display_name: fullName });

            if (error) throw error;

            if (data?.user && !data?.session) {
                // Email confirmation case (supabase real)
                setSuccess(true);
            } else if (data?.session) {
                // Auto login case (Mock or Supabase auto-confirm)
                // We'll show success anyway or redirect? 
                // Let's show success message but mention "Account created!"
                setSuccess(true);
            }

        } catch (err: any) {
            setError(err.message || 'An error occurred during sign up');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
                <Card className="w-full max-w-md border-teal-500/20">
                    <CardHeader className="text-center">
                        <div className="mx-auto bg-teal-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                            <Mail className="h-6 w-6 text-teal-500" />
                        </div>
                        <h1 className="text-2xl font-bold text-teal-500">Account Created!</h1>
                    </CardHeader>
                    <CardContent className="text-center text-muted-foreground">
                        <p>Welcome, <strong>{fullName}</strong>!</p>
                        <p className="mt-2">You can now sign in to access your dashboard.</p>
                    </CardContent>
                    <CardFooter className="flex justify-center">
                        <Link to="/login">
                            <Button variant="outline">Go to Login</Button>
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        )
    }

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
            <Card className="w-full max-w-md border-teal-500/20 shadow-2xl shadow-teal-500/10">
                <CardHeader className="text-center space-y-2">
                    <div className="mx-auto bg-teal-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-2">
                        <ShieldCheck className="h-6 w-6 text-teal-500" />
                    </div>
                    <h1 className="text-2xl font-bold">Create an account</h1>
                    <CardDescription>Start analyzing your legal documents today</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSignup} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullname">Full Name</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="fullname"
                                    type="text"
                                    placeholder="John Doe"
                                    className="pl-9"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    className="pl-9"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="pl-9"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="text-sm text-red-500 bg-red-500/10 p-2 rounded border border-red-500/20 text-center">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full" variant="gradient" disabled={loading}>
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            Create Account
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center border-t border-border pt-6">
                    <p className="text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <Link to="/login" className="text-teal-500 hover:underline font-medium">
                            Sign in
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
