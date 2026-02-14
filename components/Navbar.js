'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function Navbar({ user }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut();
        router.push('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold gradient-text">
                        AI Learn
                    </Link>

                    <div className="flex items-center gap-6">
                        {user ? (
                            <>
                                <Link
                                    href="/learn"
                                    className={`transition-colors ${pathname === '/learn' ? 'text-purple-400' : 'text-gray-300 hover:text-white'
                                        }`}
                                >
                                    Learn
                                </Link>
                                <Link
                                    href="/history"
                                    className={`transition-colors ${pathname === '/history' ? 'text-purple-400' : 'text-gray-300 hover:text-white'
                                        }`}
                                >
                                    History
                                </Link>
                                <div className="flex items-center gap-3">
                                    {user.photoURL && (
                                        <img
                                            src={user.photoURL}
                                            alt={user.displayName || 'User'}
                                            className="w-8 h-8 rounded-full"
                                        />
                                    )}
                                    <span className="text-sm text-gray-300">{user.displayName || user.email}</span>
                                    <button onClick={handleSignOut} className="text-sm text-gray-400 hover:text-white">
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <Link href="/login">
                                <button className="btn-primary">Get Started</button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
