import React from 'react';
import { motion } from 'framer-motion';
import ecommerceMockup from '../assets/ecommerce-mockup.png';
import podMockup from '../assets/pod-mockup.png';
import localBusinessMockup from '../assets/local-business-mockup.png';
import portfolioMockup from '../assets/portfolio-mockup.png';

const mockups = [
    {
        title: "E-Commerce Store",
        category: "Retail",
        image: ecommerceMockup,
        color: "from-purple-500 to-pink-500"
    },
    {
        title: "Print on Demand",
        category: "Creative",
        image: podMockup,
        color: "from-orange-400 to-red-500"
    },
    {
        title: "Local Business",
        category: "Service",
        image: localBusinessMockup,
        color: "from-green-400 to-emerald-600"
    },
    {
        title: "Portfolio",
        category: "Personal",
        image: portfolioMockup,
        color: "from-blue-400 to-indigo-600"
    }
];

const MockupGallery = () => {
    return (
        <section id="examples" className="py-20 bg-dark-lighter relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Stunning Results</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        See what our AI can build for you. Professional, responsive, and unique.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {mockups.map((mockup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative rounded-xl overflow-hidden shadow-2xl border border-white/5"
                        >
                            {/* Browser Frame */}
                            <div className="bg-dark-card h-8 flex items-center px-4 gap-2 border-b border-white/5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                <div className="ml-4 h-4 bg-white/10 rounded-full w-1/3" />
                            </div>

                            <div className="relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={mockup.image}
                                    alt={mockup.title}
                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${mockup.color} w-fit mb-2`}>
                                        {mockup.category}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white">{mockup.title}</h3>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MockupGallery;
