import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Zap, ArrowRight, Target, Search, Stars, Code,
    MonitorPlay, TrendingUp, BarChart, Rocket, Quote, Hexagon, CheckCircle2, Users, User, Heart, Lightbulb, PieChart, Shield, Layout, Globe, Users2, Briefcase, GraduationCap
} from 'lucide-react';
import { ASSETS_CONFIG } from '../config/assets';
import { MediaNode } from '../components/common/MediaNode';
import { SectionHeader } from '../components/common/SectionHeader';

export function HomeView() {
    const containerRef = useRef(null);
    const navigate = useNavigate();

    return (
        <div className="relative bg-[#fdfaf8]" ref={containerRef}>
            {/* 1. HERO */}
            <section className="relative min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden bg-stone-900">
                {/* Background Video */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover opacity-50 grayscale brightness-75"
                    >
                        <source src={ASSETS_CONFIG.homeVideo} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-transparent to-[#fdfaf8]" />
                </div>

                <div className="relative z-10 max-w-6xl mx-auto text-center space-y-16">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-violet-600/10 border border-violet-600/20 backdrop-blur-xl mb-4">
                        <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
                        <span className="text-[10px] md:text-xs font-black tracking-[0.3em] text-violet-300 uppercase">
                            Digital Excellence Protocol
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-[0.85] drop-shadow-2xl">
                        We Create <br className="hidden sm:block" />
                        <span className="text-violet-500">
                            Crazy Content
                        </span>
                    </h1>

                    <p className="text-white/80 text-lg md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed">
                        Crazz Media is a 360° digital marketing agency helping brands grow through <span className="text-white font-black italic">bold ideas</span>,
                        powerful storytelling, and performance-driven strategies.
                    </p>

                    <div className="inline-flex flex-wrap gap-12 justify-center py-8 px-12 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center text-violet-400">
                                <Stars size={20} />
                            </div>
                            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-white/60 text-left">Crazy<br />Content</span>
                        </div>
                        <div className="w-px h-12 bg-white/10 hidden md:block" />
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center text-violet-400">
                                <Rocket size={20} />
                            </div>
                            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-white/60 text-left">Exceptional<br />Campaigns</span>
                        </div>
                        <div className="w-px h-12 bg-white/10 hidden md:block" />
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center text-violet-400">
                                <BarChart size={20} />
                            </div>
                            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-white/60 text-left">Up to 10X<br />ROAS</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-8 justify-center pt-8">
                        <button
                            onClick={() => navigate('/contact')}
                            className="group relative bg-violet-600 hover:bg-violet-500 text-white font-black px-12 py-6 rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(124,58,237,0.3)] flex items-center gap-4 cursor-pointer overflow-hidden uppercase text-sm tracking-widest"
                        >
                            <span className="relative z-10 transition-transform group-hover:translate-x-[-4px]">Let’s Get Started</span>
                            <ArrowRight size={20} className="relative z-10 transition-transform group-hover:translate-x-2" />
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <button
                            onClick={() => navigate('/about')}
                            className="group px-12 py-6 border border-white/20 font-black text-sm uppercase tracking-widest rounded-full backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all text-white active:scale-95 cursor-pointer flex items-center gap-3"
                        >
                            View Our Work <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        </button>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
                    <div className="w-px h-12 bg-gradient-to-b from-violet-600 to-transparent" />
                </div>
            </section>

            {/* MARQUEE */}
            <section className="bg-white border-y border-stone-100 overflow-hidden py-10">
                <div className="flex gap-20 animate-none opacity-40 grayscale overflow-x-auto no-scrollbar justify-center px-10">
                    {["BOLD", "CREATIVE", "STRATEGIC", "PERFORMANCE", "RESULTS", "GROWTH"].map((c, i) => (
                        <div key={i} className="flex items-center gap-4 shrink-0">
                            <Zap size={20} className="text-violet-600" />
                            <span className="font-black text-[11px] uppercase tracking-[0.4em] text-stone-600">{c}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* 2. WHO WE ARE */}
            <div className="relative bg-white py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="space-y-10">
                        <SectionHeader subtitle="Identity" title="Who We Are" centered={false} />
                        <div className="space-y-6 text-stone-600 text-lg font-medium leading-relaxed">
                            <p>Crazz Media is built for brands that refuse to be ordinary.</p>
                            <p>
                                We are a team of strategists, creatives, and performance marketers who combine creativity
                                with data to deliver measurable growth. From scroll-stopping content to high-performing ad
                                campaigns, every move we make is aligned with one goal — results.
                            </p>
                            <p>
                                If you want safe marketing, we are not the right agency. If you want impactful campaigns that
                                drive engagement, conversions, and up to 4X ROAS, you are in the right place.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="rounded-[48px] overflow-hidden shadow-2xl border border-stone-200 aspect-video bg-stone-100">
                            <MediaNode src={ASSETS_CONFIG.gallery?.[1]} />
                        </div>
                    </div>
                </section>
            </div>

            {/* 3. WHAT MAKES US DIFFERENT */}
            <div className="relative bg-[#fdfaf8] py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8">
                    <SectionHeader subtitle="Edge" title="What Makes Crazz Media Different" centered={true} />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                        {[
                            { t: "Bold, unconventional content strategies", i: <Lightbulb size={24} /> },
                            { t: "Performance-focused marketing approach", i: <Target size={24} /> },
                            { t: "Platform-specific creative execution", i: <Layout size={24} /> },
                            { t: "Data-backed decision making", i: <PieChart size={24} /> },
                            { t: "Strong focus on conversions and ROI", i: <TrendingUp size={24} /> },
                        ].map((v, i) => (
                            <div key={i} className="flex flex-col items-center text-center p-10 bg-white rounded-3xl border border-stone-100 shadow-sm hover:border-violet-600/20 transition-all">
                                <div className="w-16 h-16 rounded-2xl bg-violet-600/5 flex items-center justify-center text-violet-600 mb-6 font-bold">
                                    {v.i}
                                </div>
                                <span className="font-black text-sm uppercase tracking-widest text-stone-900 leading-tight">
                                    {v.t}
                                </span>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-stone-500 font-black uppercase text-[10px] tracking-widest mt-16">
                        We ensure every campaign looks strong and performs even stronger.
                    </p>
                </section>
            </div>

            {/* 4. SERVICES */}
            <div className="relative bg-white py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8">
                    <SectionHeader subtitle="Solutions" title="Our 360° Digital Marketing Services" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                        {[
                            { t: "Social Media Marketing", d: "Content strategy and community management that builds loyal audiences.", i: <Users2 size={24} /> },
                            { t: "Performance Marketing", d: "Data-backed ad campaigns across Meta and Google ads designed for scale.", i: <BarChart size={24} /> },
                            { t: "Branding and Visual Identity", d: "Turning business goals into a powerful, unforgettable brand identity.", i: <Stars size={24} /> },
                            { t: "Content Creation and Campaigns", d: "High-impact reels, graphics, and video content for all channels.", i: <MonitorPlay size={24} /> },
                            { t: "Influencer and Collaboration Marketing", d: "Strategic brand collaborations that build trust and drive conversions.", i: <User size={24} /> },
                            { t: "Website and Digital Experiences", d: "Conversion-optimized landing pages and digital products.", i: <Globe size={24} /> },
                        ].map((s, i) => (
                            <div key={i} className="bg-stone-50/50 p-10 rounded-3xl border border-stone-100 hover:border-violet-600/30 transition-all group">
                                <div className="w-14 h-14 rounded-2xl bg-white border border-stone-100 flex items-center justify-center text-violet-600 mb-8 shadow-sm group-hover:scale-110 transition-transform">
                                    {s.i}
                                </div>
                                <h5 className="font-black text-sm uppercase mb-4 text-stone-900 tracking-wider font-bold">{s.t}</h5>
                                <p className="text-stone-500 text-sm leading-relaxed font-medium">{s.d}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-stone-400 font-bold text-sm mt-16">One agency. One strategy. Scalable growth.</p>
                </section>
            </div>

            {/* 5. WHY BRANDS CHOOSE US */}
            <div className="relative bg-[#fdfaf8] py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <SectionHeader subtitle="Value" title="Why Brands Choose Crazz Media" centered={false} />
                        <ul className="space-y-8 mt-12">
                            {[
                                "We create original ideas, not copied trends",
                                "Every strategy is tailored to business goals",
                                "We prioritize engagement, growth, and ROAS",
                                "Transparent processes and long-term partnerships",
                            ].map((text, i) => (
                                <li key={i} className="flex items-center gap-6 text-sm font-black uppercase tracking-widest text-stone-500">
                                    <div className="w-10 h-10 rounded-xl bg-violet-600/5 flex items-center justify-center text-violet-600 shrink-0">
                                        <CheckCircle2 size={18} />
                                    </div>
                                    {text}
                                </li>
                            ))}
                        </ul>
                        <p className="text-violet-600 font-black text-[10px] uppercase tracking-widest mt-12">
                            Your growth is our success metric.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                        {[
                            { v: "20+", t: "Worked With Brands" },
                            { v: "100%", t: "Tailored Strategy" },
                            { v: "Original", t: "Concept Execution" },
                            { v: "Scalable", t: "Growth Logic" }
                        ].map((stat, i) => (
                            <div key={i} className="p-12 bg-white border border-stone-100 rounded-[32px] flex flex-col items-center justify-center text-center shadow-sm hover:border-violet-600/20 transition-all">
                                <span className="text-3xl font-black text-stone-900 mb-3">{stat.v}</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">{stat.t}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Final CTA */}
            <div className="bg-stone-900 text-white py-40 text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-violet-600/10 blur-[120px] pointer-events-none" />
                <section className="max-w-4xl mx-auto px-8 relative z-10">
                    <h3 className="text-2xl md:text-5xl font-black uppercase tracking-tighter mb-12 leading-none">
                        Ready to scale your brand with <br /> high-impact marketing and maximum ROI?
                    </h3>
                    <button
                        onClick={() => navigate('/contact')}
                        className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-12 py-6 rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl text-lg flex items-center gap-4 mx-auto cursor-pointer"
                    >
                        Get in touch with Crazz Media today. <ArrowRight size={22} />
                    </button>
                    <p className="mt-12 text-[10px] font-black tracking-widest text-white/20 uppercase">© 2026 Crazz Media Protocol</p>
                </section>
            </div>
        </div>
    );
}