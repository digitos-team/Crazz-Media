import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Instagram } from 'lucide-react';
import { ASSETS_CONFIG } from '../../config/assets';

export function Footer() {
    return (
        <footer className="relative z-20 bg-stone-50 py-24 md:py-32 border-t border-primary/10 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
                <div className="col-span-1 lg:col-span-1">
                    <Link to="/" className="flex items-center gap-3 mb-8">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-black rounded-[10px] md:rounded-[14px] flex items-center justify-center shadow-lg transition-all overflow-hidden cursor-pointer">
                            <img src={ASSETS_CONFIG.logo} className="w-full h-full object-cover" alt="Logo" />
                        </div>
                        <span className="font-black text-xl md:text-2xl tracking-tighter uppercase font-outfit text-stone-900 leading-none cursor-pointer">CrazzMedia</span>
                    </Link>
                    <p className="text-stone-700 text-xs md:text-sm max-w-xs font-medium leading-relaxed italic">"Engineering Authority <br /> Through Technical ROI Node Sync."</p>
                </div>

                <div>
                    <h5 className="font-bold mb-8 md:mb-10 text-[10px] uppercase tracking-[0.4em] text-stone-900 font-black">Sync Nodes</h5>
                    <ul className="space-y-4 md:space-y-6 text-sm font-bold uppercase tracking-widest text-stone-600">
                        {['home', 'about', 'contact'].map(v => (
                            <li key={v}>
                                <Link
                                    to={v === 'home' ? '/' : `/${v}`}
                                    className="hover:text-secondary transition-colors uppercase text-[10px] md:text-[11px]"
                                >
                                    {v} Hub
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h5 className="font-bold mb-8 md:mb-10 text-[10px] uppercase tracking-[0.4em] text-stone-900 font-black">Architecture</h5>
                    <ul className="space-y-4 md:space-y-6 text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-stone-600">
                        <li>Logic Core</li>
                        <li>ROI Protocol</li>
                        <li>Scale Node</li>
                        <li>
                            <Link to="/privacy" className="hover:text-secondary transition-colors">
                                Privacy Policy
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="text-left">
                    <h5 className="font-bold mb-8 md:mb-10 text-[10px] uppercase tracking-[0.4em] text-stone-900 font-black">Sync with us</h5>
                    <div className="flex gap-6 text-stone-500">
                        <Instagram size={20} className="hover:text-secondary cursor-pointer transition-colors" />
                        <Linkedin size={20} className="hover:text-secondary cursor-pointer transition-colors" />
                        <Twitter size={20} className="hover:text-secondary cursor-pointer transition-colors" />
                    </div>
                    <div className="mt-10 md:mt-12 text-[10px] font-black uppercase text-stone-500 tracking-[0.3em]">Crazz Media © 2026</div>
                </div>
            </div>
        </footer>
    );
}
