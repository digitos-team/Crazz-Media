import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ASSETS_CONFIG } from '../../config/assets';

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isHome = location.pathname === '/';
    const scrolledBg = 'bg-white/90 backdrop-blur-md border-b border-stone-100 py-4 shadow-sm';
    const defaultBg = 'bg-transparent py-8 md:py-12';

    const getNavPath = (v) => v === 'home' ? '/' : `/${v}`;

    return (
        <>
            <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? scrolledBg : defaultBg}`}>
                <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-10 h-10 bg-stone-900 rounded-xl flex items-center justify-center transition-all group-hover:bg-violet-600 group-hover:rotate-6 overflow-hidden shadow-lg">
                            <img src={ASSETS_CONFIG.logo} className="w-full h-full object-cover" alt="Logo" />
                        </div>
                        <span className={`font-black text-2xl tracking-tighter uppercase font-outfit transition-colors ${(scrolled || !isHome) ? 'text-stone-900' : 'text-stone-900 md:text-white'}`}>CrazzMedia</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-12">
                        {['home', 'services', 'about', 'contact'].map(v => (
                            <NavLink
                                key={v}
                                to={getNavPath(v)}
                                className={({ isActive }) =>
                                    `text-[11px] font-black uppercase tracking-widest transition-all cursor-pointer ${isActive ? 'text-violet-600' :
                                        (scrolled || !isHome) ? 'text-stone-900 opacity-90 hover:opacity-100' : 'text-white/90 hover:text-white'
                                    }`
                                }
                            >
                                {v}
                            </NavLink>
                        ))}
                        <Link
                            to="/contact"
                            className={`px-8 py-3 text-[11px] font-black uppercase tracking-widest rounded-full transition-all cursor-pointer active:scale-95 shadow-md ${scrolled || !isHome ? 'bg-violet-600 text-white hover:bg-violet-700' : 'bg-white text-stone-900 hover:bg-stone-50'}`}
                        >
                            Inquire
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className={`md:hidden p-2 transition-colors cursor-pointer ${(scrolled || mobileMenuOpen || !isHome) ? 'text-stone-900' : 'text-stone-900 md:text-white'}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer & Backdrop */}
            <div
                className={`fixed inset-0 z-40 bg-stone-900/40 backdrop-blur-sm transition-opacity duration-500 md:hidden ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setMobileMenuOpen(false)}
            />

            <div className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-white transition-all duration-500 md:hidden shadow-[-20px_0_50px_rgba(0,0,0,0.1)] ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full pt-24 px-8 gap-8">
                    {['home', 'services', 'about', 'contact'].map(v => (
                        <NavLink
                            key={v}
                            to={getNavPath(v)}
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) =>
                                `text-xl font-black uppercase tracking-widest text-right transition-all pb-2 border-b-2 ${isActive ? 'text-violet-600 border-violet-600' : 'text-stone-400 border-transparent hover:text-stone-900'
                                }`
                            }
                        >
                            {v}
                        </NavLink>
                    ))}
                    <div className="mt-auto pb-12 space-y-6">
                        <Link
                            to="/contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full bg-violet-600 text-white font-black py-5 rounded-xl text-xs flex items-center justify-center uppercase tracking-widest shadow-lg cursor-pointer hover:bg-violet-700 active:scale-95 transition-all"
                        >
                            Start Project
                        </Link>
                        <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.3em] text-center italic">© 2026 CRAZZ MEDIA</p>
                    </div>
                </div>
            </div>
        </>
    );
}
