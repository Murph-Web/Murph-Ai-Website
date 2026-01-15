import React from 'react';
import { Sparkles, Twitter, Github, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-murph-main border-t border-murph-light/50 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-murph-accent to-murph-secondary flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-murph-main" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white">MurphAi</span>
                        </div>
                        <p className="text-murph-muted mb-6">
                            The #1 AI tool for repurposing long-form content into viral shorts.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-murph-muted hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-murph-muted hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                            <a href="#" className="text-murph-muted hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                            <a href="#" className="text-murph-muted hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-murph-muted">
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Integration</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Changelog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Resources</h4>
                        <ul className="space-y-2 text-murph-muted">
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Community</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">API Docs</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Legal</h4>
                        <ul className="space-y-2 text-murph-muted">
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-murph-accent transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-murph-light/30 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-murph-muted text-sm">© {new Date().getFullYear()} MurphAi Inc. All rights reserved.</p>
                    <p className="text-murph-muted text-sm flex items-center gap-1">
                        Made with <span className="text-red-500">♥</span> by <a href="#" className="text-white hover:underline">Murph Team</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
