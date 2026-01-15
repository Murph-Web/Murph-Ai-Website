import React from 'react';
import { Play, Upload, Wand2 } from 'lucide-react';
import Button from './Button';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-murph-accent/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-murph-secondary/20 rounded-full blur-[128px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-murph-light/50 border border-murph-light backdrop-blur-sm mb-8 animate-fade-in">
                    <span className="flex h-2 w-2 rounded-full bg-murph-accent animate-pulse"></span>
                    <span className="text-sm font-medium text-murph-accent">#1 AI Video Repurposing Tool</span>
                </div>

                {/* Heading */}
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight animate-slide-up">
                    Turn Long Videos into <br />
                    <span className="gradient-text">Viral Shorts in Seconds</span>
                </h1>

                {/* Subheading */}
                <p className="max-w-2xl mx-auto text-lg md:text-xl text-murph-muted mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    MurphAi analyzes your long-form content, identifies the most engaging hooks,
                    and automatically creates captioned shorts optimized for TikTok, Reels, and Shorts.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <Button size="lg" className="w-full sm:w-auto gap-2">
                        <Wand2 className="w-5 h-5" />
                        Generate Clips for Free
                    </Button>
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2">
                        <Play className="w-5 h-5" />
                        View Demo
                    </Button>
                </div>

                {/* Dashboard Mockup */}
                <div className="relative max-w-5xl mx-auto rounded-2xl border border-murph-light/30 bg-murph-light/10 backdrop-blur-md p-2 md:p-4 shadow-2xl shadow-murph-accent/10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <div className="rounded-xl overflow-hidden bg-murph-main aspect-video border border-murph-light/20 relative group">
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-white font-medium border border-white/30 rounded-full px-4 py-2 bg-black/50 backdrop-blur-sm">Interactive Demo</span>
                        </div>
                        {/* Visual placeholder mimicking a dashboard interface */}
                        <div className="absolute inset-0 flex">
                            <div className="w-1/4 border-r border-murph-light/20 p-4 space-y-3 hidden md:block">
                                <div className="h-2 w-20 bg-murph-light rounded"></div>
                                <div className="h-8 w-full bg-murph-accent/10 rounded border border-murph-accent/20"></div>
                                <div className="h-8 w-full bg-murph-light/30 rounded"></div>
                                <div className="h-8 w-full bg-murph-light/30 rounded"></div>
                            </div>
                            <div className="flex-1 p-6 flex flex-col items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-murph-accent/20 flex items-center justify-center mb-4">
                                    <Upload className="w-8 h-8 text-murph-accent" />
                                </div>
                                <div className="text-murph-muted text-sm">Drop your video link here or upload file</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trusted By */}
                <div className="mt-16 pt-10 border-t border-murph-light/30">
                    <p className="text-sm text-murph-muted mb-6">Trusted by 10,000+ creators and brands</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500 text-murph-muted font-bold text-xl">
                        {/* Simple text placeholders for logos */}
                        <span>NETFLIX</span>
                        <span>SPOTIFY</span>
                        <span>AIRBNB</span>
                        <span>GOOGLE</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
