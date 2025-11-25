import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Cpu, Sliders, Rocket } from 'lucide-react';

const steps = [
    {
        icon: Palette,
        title: "Choose Your Style",
        description: "Select from our curated collection of premium, high-converting design aesthetics."
    },
    {
        icon: Cpu,
        title: "AI Builds It",
        description: "Our advanced AI generates your unique website structure, copy, and images in seconds."
    },
    {
        icon: Sliders,
        title: "Customize Details",
        description: "Fine-tune colors, fonts, and content with our intuitive, no-code editor."
    },
    {
        icon: Rocket,
        title: "Launch Live",
        description: "Publish your SEO-optimized site instantly and start attracting customers."
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-20 bg-dark relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        From concept to launch in four simple steps. No coding required.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="relative group"
                        >
                            <div className="bg-dark-card border border-white/5 p-8 rounded-2xl hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] h-full">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <step.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>

                            {/* Connector Line (Desktop only) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[1px] bg-gradient-to-r from-white/10 to-transparent" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
