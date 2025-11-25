import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Award, Users, Smartphone } from 'lucide-react';

const stats = [
    { icon: Award, label: "Years Experience", value: "10+" },
    { icon: CheckCircle, label: "Sites Launched", value: "500+" },
    { icon: Users, label: "Happy Clients", value: "98%" },
    { icon: Smartphone, label: "Mobile Ready", value: "100%" },
];

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-dark relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <div className="inline-block mb-4 px-4 py-1 rounded-full bg-primary/10 border border-primary/20">
                            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Proven Expertise</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            10 Years of Web Design <br />
                            <span className="text-gradient">Mastery</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            We combine a decade of professional design experience with cutting-edge AI technology.
                            Our team understands the nuances of UI/UX, branding, and digital marketing that
                            machines alone can't replicate. We don't just generate sites; we engineer success.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                                        <stat.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                                        <div className="text-sm text-gray-400">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Visual/Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative z-10 bg-gradient-to-br from-dark-card to-dark border border-white/10 p-8 rounded-2xl shadow-2xl">
                            <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary" />
                                <div>
                                    <div className="font-bold text-lg">NextGen AI Team</div>
                                    <div className="text-sm text-gray-400">Senior Designers & AI Engineers</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {["Strategic Brand Analysis", "Conversion Rate Optimization", "Advanced SEO Architecture", "Custom AI Model Fine-tuning"].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-secondary" />
                                        <span className="text-gray-300">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Experience;
