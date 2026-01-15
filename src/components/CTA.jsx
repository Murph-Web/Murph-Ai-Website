import React from 'react';
import Button from './Button';
import { Sparkles } from 'lucide-react';

const CTA = () => {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-murph-accent/10 to-transparent pointer-events-none" />

            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center justify-center p-3 mb-8 bg-murph-light/50 rounded-2xl border border-murph-light shadow-xl shadow-black/50">
                    <Sparkles className="w-8 h-8 text-murph-accent" />
                </div>

                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                    Ready to go viral?
                </h2>
                <p className="text-xl text-murph-muted mb-10 max-w-2xl mx-auto">
                    Join 10,000+ creators using MurphAi to dominate Shorts, Reels, and TikTok.
                    Start for free, no credit card required.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" variant="primary" className="w-full sm:w-auto text-lg px-10 py-4 shadow-xl shadow-murph-accent/20">
                        Get Started for Free
                    </Button>
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg px-10 py-4">
                        Book a Demo
                    </Button>
                </div>

                <p className="mt-6 text-sm text-murph-muted">
                    7-day free trial • Cancel anytime • 24/7 Support
                </p>
            </div>
        </section>
    );
};

export default CTA;
