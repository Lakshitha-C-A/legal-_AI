import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
    user: User | null;
    session: Session | null;
    loading: boolean;
    signIn: (email: string, password?: string) => Promise<{ error: any }>;
    signUp: (email: string, password?: string, metadata?: any) => Promise<{ data: any; error: any }>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    session: null,
    loading: true,
    signIn: async () => ({ error: null }),
    signUp: async () => ({ data: null, error: null }),
    signOut: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isSupabaseConfigured) {
            console.log("Supabase not configured, using mock auth");
            const storedUser = localStorage.getItem('mock_user');
            if (storedUser) {
                try {
                    const parsedUser = JSON.parse(storedUser);
                    setUser(parsedUser);
                    setSession({ user: parsedUser, access_token: 'mock-token', token_type: 'bearer', expires_in: 3600, refresh_token: 'mock-refresh' } as Session);
                } catch (e) {
                    console.error("Failed to parse mock user", e);
                }
            }
            setLoading(false);
            return;
        }

        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const signIn = async (email: string, password?: string) => {
        if (!isSupabaseConfigured) {
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockUser = {
                id: 'mock-user-id',
                email: email,
                app_metadata: {},
                user_metadata: { display_name: email.split('@')[0] },
                aud: 'authenticated',
                created_at: new Date().toISOString()
            } as User;
            setUser(mockUser);
            setSession({ user: mockUser, access_token: 'mock-token', token_type: 'bearer', expires_in: 3600, refresh_token: 'mock-refresh' } as Session);
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            return { error: null };
        }

        return await supabase.auth.signInWithPassword({
            email,
            password: password || '',
        });
    };

    const signUp = async (email: string, password?: string, metadata?: any) => {
        if (!isSupabaseConfigured) {
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockUser = {
                id: 'mock-user-id',
                email: email,
                app_metadata: {},
                user_metadata: metadata || { display_name: email.split('@')[0] },
                aud: 'authenticated',
                created_at: new Date().toISOString()
            } as User;

            // For mock signup, we auto-login or simulate email sent. 
            // Let's simulate auto-login for better UX in demo
            setUser(mockUser);
            setSession({ user: mockUser, access_token: 'mock-token', token_type: 'bearer', expires_in: 3600, refresh_token: 'mock-refresh' } as Session);
            localStorage.setItem('mock_user', JSON.stringify(mockUser));

            return { data: { user: mockUser, session: { user: mockUser } }, error: null };
        }

        return await supabase.auth.signUp({
            email,
            password: password || '',
            options: {
                data: metadata,
            },
        });
    };

    const signOut = async () => {
        if (!isSupabaseConfigured) {
            setUser(null);
            setSession(null);
            localStorage.removeItem('mock_user');
            return;
        }
        await supabase.auth.signOut();
    };

    return (
        <AuthContext.Provider value={{ user, session, loading, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};
