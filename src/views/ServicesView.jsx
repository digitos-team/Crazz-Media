import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '../components/common/SectionHeader';
import {
    Zap, Rocket, Target, Stars, Share2, Globe, CheckCircle2,
    ArrowRight, MessageSquare, Layout, PieChart, TrendingUp
} from 'lucide-react';
import { ASSETS_CONFIG } from '../config/assets';
import { MediaNode } from '../components/common/MediaNode';
export function ServicesView() {
    const navigate = useNavigate();
    const services = [
        {
            title: "Social Media Marketing",
            desc: "We build brand presence that converts attention into action.",
            points: [
                "Content planning and calendars",
                "Post, reel, and carousel creation",
                "Caption writing and hashtag strategy",
                "Community management",
                "Engagement and growth optimization"
            ],
            platforms: "Instagram, Facebook, LinkedIn, X, YouTube",
            icon: <Share2 className="text-violet-600" size={24} />
        },
        {
            title: "Performance Marketing (Paid Advertising)",
            desc: "Conversion-focused campaigns built for scalability.",
            points: [
                "Meta Ads (Instagram and Facebook)",
                "Google Ads",
                "Lead generation campaigns",
                "Sales and retargeting funnels",
                "Ad creatives and copywriting"
            ],
            extra: "Our performance campaigns are optimized to deliver up to 4X ROAS.",
            icon: <TrendingUp className="text-violet-600" size={24} />
        },
        {
            title: "Branding and Visual Identity",
            desc: "Strong branding creates trust and recognition.",
            points: [
                "Brand strategy",
                "Logo and identity design",
                "Typography and color systems",
                "Brand guidelines",
                "Visual storytelling"
            ],
            icon: <Stars className="text-violet-600" size={24} />
        },
        {
            title: "Content Creation and Campaigns",
            desc: "Strategic content built to engage and convert.",
            points: [
                "Campaign ideation and execution",
                "High-performing creatives",
                "Platform-specific content formats",
                "Story-driven brand communication"
            ],
            icon: <Rocket className="text-violet-600" size={24} />
        },
        {
            title: "Influencer and Collaboration Marketing",
            desc: "Authentic partnerships that drive credibility and reach.",
            points: [
                "Influencer identification and vetting",
                "Campaign planning and execution",
                "Content coordination",
                "Performance tracking and reporting"
            ],
            icon: <MessageSquare className="text-violet-600" size={24} />
        },
        {
            title: "Website and Digital Experiences",
            desc: "Web experiences designed to convert visitors into customers.",
            points: [
                "Website strategy and structure",
                "Conversion-focused content",
                "UI/UX guidance",
                "Brand-aligned digital experiences"
            ],
            icon: <Globe className="text-violet-600" size={24} />
        }
    ];

    return (
        <div className="relative bg-[#fdfaf8]">
            {/* HERO SECTION */}
            <section className="relative min-h-[80vh] flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden bg-stone-900">
                {/* Background Video */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover opacity-40 grayscale brightness-75"
                    >
                        <source src={ASSETS_CONFIG.homeVideo} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-transparent to-[#fdfaf8]" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 backdrop-blur-md mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                        <span className="text-[10px] font-black tracking-widest text-violet-400 uppercase">
                            Agency Capabilities
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                        Our <span className="text-violet-500">Services.</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-white/70 text-lg md:text-xl font-medium leading-relaxed">
                        End-to-end digital marketing solutions designed to scale brands and deliver up to 4X ROAS.
                    </p>

                    <div className="pt-8">
                        <button
                            onClick={() => navigate('/contact')}
                            className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-10 py-5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center gap-3 mx-auto cursor-pointer"
                        >
                            Let's Scale Your Brand <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </section>

            {/* SERVICES GRID */}
            <section className="py-32 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <div key={i} className="bg-white p-10 rounded-[40px] border border-stone-100 shadow-sm hover:border-violet-600/20 transition-all group flex flex-col h-full">
                            <div className="w-16 h-16 rounded-2xl bg-[#fdfaf8] flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                                {s.icon}
                            </div>
                            <h3 className="font-black text-xl text-stone-900 mb-4 tracking-tight">{s.title}</h3>
                            <p className="text-stone-500 text-sm font-medium mb-8 leading-relaxed">{s.desc}</p>

                            <ul className="space-y-4 mb-auto">
                                {s.points.map((p, pi) => (
                                    <li key={pi} className="flex gap-3 text-xs font-bold text-stone-600 uppercase tracking-widest leading-snug">
                                        <CheckCircle2 size={14} className="text-violet-600 shrink-0 mt-0.5" />
                                        {p}
                                    </li>
                                ))}
                            </ul>

                            {s.platforms && (
                                <div className="mt-8 pt-8 border-t border-stone-100">
                                    <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest block mb-2">Platforms</span>
                                    <p className="text-xs font-black text-violet-600 uppercase tracking-widest">{s.platforms}</p>
                                </div>
                            )}

                            {s.extra && (
                                <div className="mt-8 pt-8 border-t border-stone-100">
                                    <p className="text-xs font-black text-stone-900 uppercase tracking-widest flex items-center gap-2">
                                        <Zap size={14} className="text-violet-600" />
                                        {s.extra}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* WHY OUR SERVICES WORK */}
            <section className="bg-white py-32 border-y border-stone-100">
                <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <SectionHeader subtitle="The Strategy" title="Why Our Services Work" centered={false} />
                        <div className="space-y-6 mt-10">
                            <p className="text-stone-600 text-lg font-medium leading-relaxed">
                                Because every campaign is built with a clear objective — growth.
                            </p>
                            <p className="text-stone-600 text-lg font-medium leading-relaxed">
                                We combine creative excellence with performance marketing to help brands scale efficiently
                                and achieve up to 4X ROAS.
                            </p>
                            <div className="p-8 bg-[#fdfaf8] rounded-3xl border border-stone-100 flex items-center gap-6 mt-12">
                                <div className="w-16 h-16 rounded-2xl bg-white border border-stone-100 flex items-center justify-center text-violet-600 shadow-sm font-black text-xl italic">
                                    4X
                                </div>
                                <div>
                                    <h5 className="font-black text-xs uppercase tracking-widest text-stone-900">Performance Logic</h5>
                                    <p className="text-stone-500 text-[11px] font-bold uppercase tracking-widest mt-1">Maximum ROAS Efficiency</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="rounded-[48px] overflow-hidden shadow-2xl border border-stone-200 aspect-square">
                            <MediaNode src={ASSETS_CONFIG.process} />
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="bg-stone-900 py-40 text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-violet-600/10 blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto px-8 relative z-10">
                    <h3 className="text-2xl md:text-5xl font-black uppercase tracking-tighter text-white mb-12 leading-none">
                        Let’s create campaigns that drive attention, <br /> conversions, and real business growth.
                    </h3>
                    <button
                        onClick={() => navigate('/contact')}
                        className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-10 py-5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl text-base flex items-center gap-4 mx-auto cursor-pointer"
                    >
                        Work with Crazz Media today <ArrowRight size={20} />
                    </button>
                    <p className="mt-12 text-[10px] font-black tracking-widest text-white/20 uppercase">© 2026 Crazz Media Protocol</p>
                </div>
            </section>
        </div>
    );
}
