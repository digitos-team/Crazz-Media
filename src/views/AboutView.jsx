import React from 'react';
import { Rocket, Eye, Users, Zap, Hexagon, ArrowRight, Linkedin, Twitter, Target, Shield, Handshake, TrendingUp, Users2, Briefcase, GraduationCap, PieChart } from 'lucide-react';
import { ASSETS_CONFIG } from '../config/assets';
import { MediaNode } from '../components/common/MediaNode';
import { SectionHeader } from '../components/common/SectionHeader';

export function AboutView() {
    return (
        <div className="relative bg-[#fdfaf8]">
            {/* 1. ABOUT HERO */}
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
                        <source src={ASSETS_CONFIG.aboutVideo} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-transparent to-[#fdfaf8]" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-600/10 border border-violet-600/20 backdrop-blur-md mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                        <span className="text-[10px] font-black tracking-widest text-violet-400 uppercase">
                            Agency Protocol
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                        Creative <span className="text-violet-500">Content.</span> <br /> Performance <span className="text-violet-500">Driven.</span>
                    </h1>

                    <p className="max-w-xl mx-auto text-white/70 text-lg md:text-xl font-medium leading-relaxed">
                        Fueling growth through the intersection of creativity, strategy, and technical performance.
                    </p>
                </div>
            </section>

            {/* 2. ABOUT CRAZZ MEDIA */}
            <div className="bg-white py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="space-y-10">
                        <SectionHeader subtitle="The Narrative" title="About Crazz Media." centered={false} />
                        <div className="space-y-6">
                            <p className="text-stone-600 text-lg font-medium leading-relaxed">
                                Crazz Media is a 360° digital marketing agency specializing in creative content and
                                performance-driven campaigns.
                            </p>
                            <p className="text-stone-600 text-lg font-medium leading-relaxed">
                                We believe digital marketing should do more than increase visibility. It should generate
                                demand, build trust, and drive revenue. Our approach blends creativity, strategy, and
                                analytics to help brands achieve consistent growth and measurable returns.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="rounded-[48px] overflow-hidden shadow-2xl border border-stone-200 aspect-[4/5]">
                            <MediaNode src={ASSETS_CONFIG.gallery?.[3]} />
                        </div>
                    </div>
                </section>
            </div>

            {/* 3. MISSION & VISION */}
            <div className="bg-[#fdfaf8] py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-24">
                    <div className="space-y-12">
                        <SectionHeader subtitle="The Purpose" title="Our Mission." centered={false} />
                        <p className="text-stone-600 text-lg font-medium leading-relaxed">
                            To help brands grow through crazy content, exceptional campaigns, and
                            performance-focused digital strategies that deliver up to 4X ROAS.
                        </p>
                    </div>
                    <div className="space-y-12">
                        <SectionHeader subtitle="The Future" title="Our Vision." centered={false} />
                        <p className="text-stone-600 text-lg font-medium leading-relaxed">
                            To become a trusted creative and performance partner for brands that believe in bold ideas
                            and measurable outcomes.
                        </p>
                    </div>
                </section>
            </div>

            {/* 4. OUR APPROACH */}
            <div className="bg-white py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8">
                    <SectionHeader subtitle="Execution" title="Our Approach." centered={true} />
                    <p className="text-stone-600 text-lg font-medium leading-relaxed text-center max-w-3xl mx-auto mb-16 mt-8">
                        Our process is designed for scalability and results. Every brand is unique, which is why our strategies are customized, data-driven, and continuously optimized for performance.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { t: "Think Creatively", desc: "Crafting bold ideas that capture attention.", i: <Rocket size={24} /> },
                            { t: "Plan Strategically", desc: "Data-backed roadmaps for sustainable growth.", i: <Eye size={24} /> },
                            { t: "Execute Precisely", desc: "Flawless implementation of multi-channel campaigns.", i: <Users size={24} /> },
                            { t: "Optimize Continuously", desc: "Refining every touchpoint for maximum ROI.", i: <Zap size={24} /> },
                        ].map((v, i) => (
                            <div key={i} className="p-10 bg-[#fdfaf8] border border-stone-100 rounded-[32px] hover:border-violet-600/20 transition-all shadow-sm group">
                                <div className="w-14 h-14 rounded-2xl bg-white border border-stone-100 flex items-center justify-center text-violet-600 shadow-md mb-6 group-hover:scale-110 transition-transform">
                                    {v.i}
                                </div>
                                <h4 className="text-sm font-black uppercase tracking-widest text-stone-900 mb-3">{v.t}</h4>
                                <p className="text-stone-500 text-sm font-medium leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* 5. WHAT WE STAND FOR */}
            <div className="bg-[#fdfaf8] py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8">
                    <SectionHeader subtitle="Values" title="What We Stand For." centered={false} />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                        {[
                            { t: "Creativity with purpose", i: <Target size={20} /> },
                            { t: "Strategy backed by data", i: <PieChart size={20} /> },
                            { t: "Performance-driven execution", i: <TrendingUp size={20} /> },
                            { t: "Honest and transparent partnerships", i: <Handshake size={20} /> },
                            { t: "Long-term brand growth", i: <Shield size={20} /> },
                        ].map((v, i) => (
                            <div key={i} className="flex items-center gap-6 p-8 bg-white rounded-3xl border border-stone-100 shadow-sm">
                                <div className="w-12 h-12 rounded-xl bg-violet-600/5 flex items-center justify-center text-violet-600">
                                    {v.i}
                                </div>
                                <span className="font-black text-sm uppercase tracking-widest text-stone-900 leading-tight">
                                    {v.t}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* 6. FOUNDER SECTION */}
            <div className="bg-white py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="order-2 lg:order-1">
                            <SectionHeader subtitle="Leadership" title="Founder." centered={false} />
                            <div className="mt-10 space-y-6">
                                <h3 className="text-2xl font-black text-stone-900">Siddhi Chopra</h3>
                                <p className="text-violet-600 font-black text-xs uppercase tracking-[0.2em] mb-8">Founder, Crazz Media</p>

                                <div className="space-y-4 text-stone-600 text-lg font-medium leading-relaxed">
                                    <p>
                                        Siddhi Chopra is a certified digital marketer with over 4 years of hands-on experience in
                                        growing brands across multiple industries.
                                    </p>
                                    <p>
                                        With a strong foundation in content strategy, performance marketing, and brand positioning,
                                        Siddhi has helped businesses scale their digital presence through data-backed campaigns
                                        and creative storytelling. Her approach focuses on combining innovative ideas with
                                        measurable results, ensuring every campaign contributes to real business growth.
                                    </p>
                                    <p>
                                        Under her leadership, Crazz Media has grown into a results-driven agency known for bold
                                        content, exceptional campaigns, and performance-focused strategies.
                                    </p>
                                </div>

                                <div className="flex gap-6 pt-6">
                                    <Linkedin size={24} className="text-stone-400 hover:text-violet-600 transition-colors cursor-pointer" />
                                    <Twitter size={24} className="text-stone-400 hover:text-violet-600 transition-colors cursor-pointer" />
                                </div>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="relative aspect-square max-w-md mx-auto">
                                <div className="absolute inset-0 bg-violet-600/5 rounded-full -rotate-6 scale-105" />
                                <div className="relative w-full h-full rounded-[48px] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-stone-100">
                                    <MediaNode src={ASSETS_CONFIG.team?.[1]} />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* 7. WHO WE WORK WITH */}
            <div className="bg-[#fdfaf8] py-32 border-b border-stone-100 text-black">
                <section className="max-w-7xl mx-auto px-8">
                    <SectionHeader subtitle="Partnerships" title="Who We Work With." centered={true} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mt-16">
                        {[
                            { t: "Startups", i: <Zap className="text-violet-600" /> },
                            { t: "Growing Brands", i: <TrendingUp className="text-violet-600" /> },
                            { t: "Established Businesses", i: <Briefcase className="text-violet-600" /> },
                            { t: "Entrepreneurs and Creators", i: <GraduationCap className="text-violet-600" /> },
                        ].map((v, i) => (
                            <div key={i} className="flex flex-col items-center text-center space-y-4">
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg border border-stone-100 mb-2">
                                    {v.i}
                                </div>
                                <h5 className="font-black text-sm uppercase tracking-widest text-stone-900">{v.t}</h5>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* 8. ABOUT CTA */}
            <div className="bg-stone-900 py-40 text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-violet-600/10 blur-[120px] pointer-events-none" />
                <section className="max-w-4xl mx-auto px-8 relative z-10">
                    <h3 className="text-2xl md:text-5xl font-black uppercase tracking-tighter text-white mb-12 leading-none">
                        If your brand is ready for the next level, <br /> Crazz Media is ready to partner with you.
                    </h3>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-12 py-6 rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl text-lg flex items-center gap-4 mx-auto cursor-pointer"
                    >
                        Start Your Project <ArrowRight size={22} />
                    </button>
                    <p className="mt-12 text-[10px] font-black tracking-widest text-white/20 uppercase">© 2026 Crazz Media Protocol</p>
                </section>
            </div>
        </div>
    );
}

