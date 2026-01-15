import React from 'react';
import { Bot, Zap, Share2, Layers, Type, Gauge } from 'lucide-react';

const icons = {
    Bot,
    Zap,
    Share2,
    Layers,
    Type,
    Gauge
};

const FeatureCard = ({ title, description, icon }) => {
    const Icon = icons[icon];
    return (
        <div className="p-6 rounded-2xl bg-murph-light/40 border border-murph-light hover:border-murph-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-murph-accent/5 group">
            <div className="w-12 h-12 rounded-lg bg-murph-main flex items-center justify-center border border-murph-light mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-6 h-6 text-murph-accent" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
            <p className="text-murph-muted leading-relaxed">
                {description}
            </p>
        </div>
    );
};

const Features = () => {
    const features = [
        {
            title: "AI Curation",
            description: "Our AI analyzes hours of content to find the most viral-worthy moments automatically.",
            icon: "Bot"
        },
        {
            title: "Auto Captions",
            description: "Generate 99% accurate captions with animations that keep viewers hooked.",
            icon: "Type"
        },
        {
            title: "Smart Cropping",
            description: "Automatically keeps the speaker in frame with intelligent face detection resizing.",
            icon: "Layers"
        },
        {
            title: "Virality Score",
            description: "Get a predictive score on how well your short will perform before you post.",
            icon: "Gauge"
        },
        {
            title: "Instant Export",
            description: "Render locally or in the cloud at 1080p 60fps in seconds, not hours.",
            icon: "Zap"
        },
        {
            title: "Multi-Platform",
            description: "One-click publishing to YouTube Shorts, TikTok, and Instagram Reels.",
            icon: "Share2"
        }
    ];

    return (
        <section id="features" className="py-24 bg-murph-main relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Everything you need to <span className="gradient-text">go viral</span>
                    </h2>
                    <p className="text-xl text-murph-muted">
                        Stop editing manually. Let MurphAi handle the boring stuff so you can focus on creating.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
