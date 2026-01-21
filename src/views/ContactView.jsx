import React from 'react';
import { Instagram, Mail, MessageCircle, ArrowRight, Zap, Target, TrendingUp } from 'lucide-react';
import { LinkedInIcon } from '../components/common/Icons';
import { ASSETS_CONFIG } from '../config/assets';
import { SectionHeader } from '../components/common/SectionHeader';

export function ContactView() {
    const handles = [
        { n: 'INSTAGRAM', i: <Instagram size={28} />, v: '@crazzmedia', color: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]', link: 'https://www.instagram.com/crazzmedia?igsh=NzQ5d2hkMno3eDA1&utm_source=qr' },
        { n: 'LINKEDIN', i: <LinkedInIcon size={28} />, v: 'Crazz Media', color: 'bg-[#0077b5]', link: 'https://www.linkedin.com/company/107023675/' },
        { n: 'EMAIL HQ', i: <Mail size={28} />, v: 'info.crazzmedia@gmail.com', color: 'bg-stone-700', link: 'mailto:info.crazzmedia@gmail.com' },
        { n: 'WHATSAPP', i: <MessageCircle size={28} />, v: 'Chat Now', color: 'bg-green-500', link: 'https://wa.me/919082287249' }
    ];

    return (
        <div className="relative bg-[#fdfaf8]">
            {/* 1. HERO SECTION */}
            <section className="relative min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden bg-stone-900">
                {/* Background Video */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover opacity-50 grayscale brightness-90"
                    >
                        <source src={ASSETS_CONFIG.contactVideo} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-transparent to-[#fdfaf8]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto text-center space-y-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 backdrop-blur-md mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                        <span className="text-[10px] font-black tracking-widest text-violet-400 uppercase">
                            Global Growth Sync
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                        Get In <span className="text-violet-500">Sync.</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-white/70 text-lg md:text-2xl font-medium leading-relaxed">
                        Ready to scale your brand with technical authority? <br className="hidden md:block" /> Connect with our growth engineers today.
                    </p>

                    <div className="pt-8">
                        <button
                            onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
                            className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-10 py-5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center gap-4 mx-auto cursor-pointer"
                        >
                            Explore Contact Nodes <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </section>

            {/* 2. CONTACT NODES */}
            <div className="bg-white py-24 border-b border-stone-100">
                <section className="max-w-7xl mx-auto px-8">
                    <SectionHeader subtitle="Communication Channels" title="Our Network." />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
                        {handles.map((h, i) => {
                            const Tag = h.link ? 'a' : 'div';
                            const props = h.link ? { href: h.link, target: '_blank', rel: 'noopener noreferrer' } : {};

                            return (
                                <Tag key={i} {...props} className="p-12 rounded-[48px] bg-[#fdfaf8] border border-stone-100 flex flex-col items-center text-center group transition-all hover:scale-105 hover:border-violet-600/20 shadow-sm cursor-pointer">
                                    <div className={`w-20 h-20 rounded-3xl ${h.color} flex items-center justify-center text-white mb-10 group-hover:rotate-6 transition-all shadow-xl`}>
                                        {h.i}
                                    </div>
                                    <h4 className="text-[10px] font-black uppercase text-violet-600 mb-4 tracking-[0.4em]">{h.n}</h4>
                                    <p className="text-base md:text-xl font-outfit font-black text-stone-900 tracking-tighter whitespace-nowrap">{h.v}</p>
                                </Tag>
                            );
                        })}
                    </div>
                </section>
            </div>

            {/* 3. READY TO SCALE? */}
            <div className="relative bg-[#fdfaf8] py-24 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8 flex flex-col items-center text-center">
                    <SectionHeader subtitle="Performance Logic" title="Ready for ROAS?" />
                    <p className="text-stone-500 text-lg max-w-2xl mx-auto font-medium leading-relaxed mt-10 mb-16">
                        Stop guessing your growth strategy. Partner with the agency that treats marketing like engineering.
                        We build for results, not just reach.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl">
                        {[
                            { icon: <Zap size={32} />, t: "Rapid Growth", d: "Deploy campaigns that scale efficiently from day one." },
                            { icon: <Target size={32} />, t: "Precise Targeting", d: "Zero in on your highest-converting audience segments." },
                            { icon: <TrendingUp size={32} />, t: "ROI Optimized", d: "Every dollar spent is engineered for maximum return." }
                        ].map((node, i) => (
                            <div key={i} className="flex flex-col items-center space-y-6">
                                <div className="w-16 h-16 rounded-2xl bg-violet-600/10 flex items-center justify-center text-violet-600">
                                    {node.icon}
                                </div>
                                <h5 className="font-black text-sm uppercase tracking-widest text-stone-900">{node.t}</h5>
                                <p className="text-stone-500 text-xs font-medium leading-relaxed">{node.d}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Final Footer Text */}
            <div className="py-20 text-center">
                <p className="text-[10px] font-black uppercase tracking-[1em] text-stone-300">
                    Crazz Media Protocol 2026
                </p>
            </div>
        </div>
    );
}
