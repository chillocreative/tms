import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function GuestLayout({ children }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const menuItems = [
        { name: 'Laman Utama', href: 'https://taekwondoanz.com/', external: true },
        { name: 'Daftar & Bayaran', href: 'https://yuran.taekwondoanz.com', external: true },
        {
            name: 'Jadual',
            submenu: [
                { name: 'Jadual Kelas', href: 'https://taekwondoanz.com/jadual-kelas/' },
            ],
        },
        { name: 'Taekwondo Shop', href: 'https://taekwondoanz.com/shop/', external: true },
    ];

    const [openSubmenu, setOpenSubmenu] = useState(null);

    return (
        <div className="min-h-screen flex flex-col bg-zinc-900 relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 opacity-5">
                <img
                    src="/images/hero-bg.png"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content Container */}
            <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 relative z-10">
                <div className="w-full sm:max-w-md px-6 py-8 bg-white shadow-2xl overflow-hidden sm:rounded-2xl border border-gray-100">
                    <div className="flex justify-center mb-8">
                        <Link href="/">
                            <div className="flex flex-col items-center gap-2">
                                <img src="/images/logo.png" alt="Logo" className="h-20 w-20 rounded-full shadow-md border-2 border-red-600" />
                                <span className="text-xl font-bold tracking-tight text-gray-900">
                                    TAEKWONDO CLUB
                                </span>
                            </div>
                        </Link>
                    </div>

                    {children}
                </div>
            </div>

            {/* Footer */}
            <footer className="relative z-10 py-6 bg-black/80 backdrop-blur-md border-t border-zinc-800">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-zinc-500 text-sm">
                        &copy; {new Date().getFullYear()} Taekwondo A&Z. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
