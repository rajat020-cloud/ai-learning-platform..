'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthChange } from '@/lib/auth';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthChange(async (firebaseUser) => {
            setLoading(true);
            if (firebaseUser) {
                // Sync user with backend
                try {
                    const response = await fetch('/api/user', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            firebaseUid: firebaseUser.uid,
                            email: firebaseUser.email,
                            displayName: firebaseUser.displayName || '',
                            photoURL: firebaseUser.photoURL || '',
                        }),
                    });

                    if (response.ok) {
                        setUser(firebaseUser);
                    } else {
                        setUser(null);
                    }
                } catch (error) {
                    console.error('Error syncing user:', error);
                    setUser(null);
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </AuthContext.Provider>
    );
}
