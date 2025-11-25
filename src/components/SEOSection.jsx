import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Search, BarChart, Globe } from 'lucide-react';

const SEOSection = () => {
    return (
        <section className="py-20 bg-dark-lighter relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Dominate Search Results</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Speed and SEO aren't afterthoughts—they're built into our core.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Card 1: Speed */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-dark p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-all duration-300"
                    >
                        <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                            <Zap className="w-7 h-7 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
                        <p className="text-gray-400 mb-6">
                            Core Web Vitals optimized out of the box. Achieve 99+ performance scores on Google PageSpeed Insights.
                        </p>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "99%" }}
                                transition={{ duration: 1.5, delay: 0.2 }}
                                className="h-full bg-blue-400"
                            />
                        </div>
                        <div className="text-right text-xs text-blue-400 mt-2 font-mono">Score: 99/100</div>
                    </motion.div>

                    {/* Card 2: SEO Structure */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-dark p-8 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all duration-300"
                    >
                        <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6">
                            <Search className="w-7 h-7 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Smart SEO Structure</h3>
                        <p className="text-gray-400 mb-6">
                            Semantic HTML5, auto-generated sitemaps, and schema markup ensure search engines understand your content perfectly.
                        </p>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-purple-500/10 text-purple-400 text-xs rounded border border-purple-500/20">JSON-LD</span>
                            <span className="px-2 py-1 bg-purple-500/10 text-purple-400 text-xs rounded border border-purple-500/20">Meta Tags</span>
                            <span className="px-2 py-1 bg-purple-500/10 text-purple-400 text-xs rounded border border-purple-500/20">Open Graph</span>
                        </div>
                    </motion.div>

                    {/* Card 3: Global Reach */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-dark p-8 rounded-2xl border border-white/5 hover:border-green-500/30 transition-all duration-300"
                    >
                        <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center mb-6">
                            <Globe className="w-7 h-7 text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Global CDN</h3>
                        <p className="text-gray-400 mb-6">
                            Your site is deployed to the edge, ensuring instant load times for customers anywhere in the world.
                        </p>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>New York <span className="text-green-400">20ms</span></span>
                            <span>London <span className="text-green-400">18ms</span></span>
                            <span>Tokyo <span className="text-green-400">25ms</span></span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SEOSection;
