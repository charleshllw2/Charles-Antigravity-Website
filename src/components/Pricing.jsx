import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from './Button';

const plans = [
    {
        name: "Starter",
        price: "$299",
        description: "Perfect for personal portfolios and small local businesses.",
        features: ["AI-Generated Design", "Mobile Responsive", "Basic SEO Setup", "1 Revision Round", "Hosting Included (1 Year)"],
        highlight: false
    },
    {
        name: "Professional",
        price: "$599",
        description: "Ideal for growing businesses and service providers.",
        features: ["Everything in Starter", "Advanced SEO Optimization", "Blog Integration", "3 Revision Rounds", "Analytics Dashboard", "Priority Support"],
        highlight: true,
        badge: "Most Popular"
    },
    {
        name: "E-Commerce",
        price: "$999",
        description: "Full-featured online store for selling products globally.",
        features: ["Everything in Professional", "Product Management (up to 50)", "Payment Gateway Setup", "Inventory Tracking", "Customer Accounts", "Email Marketing Integration"],
        highlight: false
    }
];

const Pricing = () => {
    return (
        <section id="pricing" className="py-20 bg-dark relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        One-time payment. No hidden monthly design fees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative p-8 rounded-2xl border ${plan.highlight ? 'bg-dark-card border-primary shadow-[0_0_30px_rgba(0,240,255,0.15)]' : 'bg-dark border-white/10 hover:border-white/20'} flex flex-col`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                                    {plan.badge}
                                </div>
                            )}

                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <div className="text-4xl font-bold mb-4">{plan.price}</div>
                            <p className="text-gray-400 text-sm mb-8">{plan.description}</p>

                            <div className="space-y-4 mb-8 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary shrink-0" />
                                        <span className="text-gray-300 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Button variant={plan.highlight ? 'primary' : 'outline'} className="w-full justify-center">
                                Choose {plan.name}
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
