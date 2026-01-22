import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Instagram } from 'lucide-react';
import { LinkedInIcon } from '../common/Icons';
import { ASSETS_CONFIG } from '../../config/assets';

export function Footer() {
    return (
        <footer className="relative z-20 bg-stone-50 py-24 md:py-32 border-t border-primary/10 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
                <div className="col-span-1 lg:col-span-1">
                    <Link to="/" className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg transition-all overflow-hidden cursor-pointer">
                            <img src={ASSETS_CONFIG.logo} className="w-full h-full object-cover" alt="Logo" />
                        </div>
                        <span className="font-light text-2xl md:text-3xl font-genty text-stone-900 leading-none cursor-pointer">Crazz Media</span>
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
                        <a href="https://www.instagram.com/crazzmedia?igsh=NzQ5d2hkMno3eDA1&utm_source=qr" target="_blank" rel="noopener noreferrer">
                            <Instagram size={20} className="hover:text-secondary cursor-pointer transition-colors" />
                        </a>
                        <a href="https://www.linkedin.com/company/107023675/" target="_blank" rel="noopener noreferrer">
                            <LinkedInIcon size={20} className="hover:text-secondary cursor-pointer transition-colors" />
                        </a>
                        <a href="https://wa.me/919082287249" target="_blank" rel="noopener noreferrer">
                            <MessageCircle size={20} className="hover:text-secondary cursor-pointer transition-colors" />
                        </a>
                    </div>
                    <div className="mt-10 md:mt-12 text-[10px] font-black uppercase text-stone-500 tracking-[0.3em]">Crazz Media © 2026</div>
                </div>
            </div>
        </footer>
    );
}
