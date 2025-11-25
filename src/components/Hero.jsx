import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Button from './Button';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img src={heroBg} alt="Futuristic AI Background" className="w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/50 to-dark" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0%,transparent_70%)]" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="inline-block mb-4 px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                        <span className="text-primary text-sm font-semibold tracking-wider uppercase">AI-Powered Web Design Revolution</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        Build Your Website in <span className="text-gradient">Minutes</span> <br />
                        Powered by <span className="text-white">Intelligence</span>
                    </h1>

                    <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Custom E-commerce, POD, and business websites optimized for SEO and built fast.
                        Get seen by the exact customers you want to attract.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button variant="primary" className="w-full sm:w-auto text-lg px-10 py-4">
                            Start Building Now <ArrowRight className="w-5 h-5" />
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto text-lg px-10 py-4">
                            View Templates <Play className="w-4 h-4 ml-2 fill-current" />
                        </Button>
                    </div>
                </motion.div>

                {/* Floating UI Elements Animation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="absolute top-1/2 left-10 hidden lg:block animate-float"
                >
                    <div className="bg-glass p-4 rounded-xl border border-white/10 shadow-2xl backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                        </div>
                        <div className="space-y-2 w-48">
                            <div className="h-2 bg-white/20 rounded w-3/4" />
                            <div className="h-2 bg-white/10 rounded w-full" />
                            <div className="h-2 bg-white/10 rounded w-5/6" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 1 }}
                    className="absolute bottom-20 right-10 hidden lg:block animate-pulse-slow"
                >
                    <div className="bg-glass px-6 py-3 rounded-full border border-primary/30 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                        <span className="text-primary font-mono text-sm">SEO Score: 100/100</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
