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
            if (firebaseUser) {
                // Set the user immediately — Firebase auth is the source of truth
                setUser(firebaseUser);
                setLoading(false);

                // Sync user with backend (non-blocking, best-effort)
                // This is for analytics/tracking only and should NOT
                // gate the user's authenticated state
                try {
                    await fetch('/api/user', {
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
                } catch (error) {
                    console.error('Error syncing user with backend:', error);
                    // Do NOT reset user — Firebase auth succeeded,
                    // backend sync failure should not log the user out
                }
            } else {
                setUser(null);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </AuthContext.Provider>
    );
}
