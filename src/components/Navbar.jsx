import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-murph-main/80 backdrop-blur-md border-b border-murph-light/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-murph-accent to-murph-secondary flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-murph-main" />
                        </div>
                        <span className="font-bold text-2xl tracking-tight text-white">
                            Murph<span className="text-murph-accent">Ai</span>
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#features" className="text-murph-muted hover:text-white transition-colors">Features</a>
                        <a href="#use-cases" className="text-murph-muted hover:text-white transition-colors">Use Cases</a>
                        <a href="#pricing" className="text-murph-muted hover:text-white transition-colors">Pricing</a>
                        <Button variant="ghost" className="mr-2">Login</Button>
                        <Button variant="primary">Get Started</Button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-murph-text hover:text-white focus:outline-none"
                        >
                            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-murph-main border-b border-murph-light">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <a href="#features" className="block px-3 py-2 text-base font-medium text-murph-muted hover:text-white hover:bg-murph-light rounded-md">Features</a>
                        <a href="#use-cases" className="block px-3 py-2 text-base font-medium text-murph-muted hover:text-white hover:bg-murph-light rounded-md">Use Cases</a>
                        <a href="#pricing" className="block px-3 py-2 text-base font-medium text-murph-muted hover:text-white hover:bg-murph-light rounded-md">Pricing</a>
                        <div className="pt-4 flex flex-col gap-3">
                            <Button variant="secondary" className="w-full justify-center">Login</Button>
                            <Button variant="primary" className="w-full justify-center">Get Started Free</Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
