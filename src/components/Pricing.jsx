import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        price: 'Free',
        features: ['3 Mock Tests', 'Basic Notes', 'Community Access'],
        color: 'border-white/10'
    },
    {
        name: 'Pro',
        price: '₹499',
        period: '/year',
        features: ['Unlimited Mock Tests', 'Complete Video Courses', 'Mentor Support', 'Doubt Solving'],
        recommended: true,
        color: 'border-purple-500'
    },
    {
        name: 'Elite',
        price: '₹999',
        period: '/lifetime',
        features: ['All Pro Features', 'Offline Downloads', '1-on-1 Mentorship', 'Job Alerts'],
        color: 'border-white/10'
    }
];

const Pricing = () => {
    return (
        <section className="py-20 bg-black/20" id="pricing">
            <div className="container mx-auto px-6 text-center">
                <h2 className="section-title">Flexible Pricing</h2>
                <p className="text-gray-400 mb-16">Choose the plan that fits your preparation needs.</p>

                <div className="grid md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className={`relative card flex flex-col ${plan.recommended ? 'border-purple-500 shadow-purple-500/20 shadow-2xl z-10 scale-100 md:scale-105' : 'border-white/10'}`}
                        >
                            {plan.recommended && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
                            <div className="flex justify-center items-end mb-6">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                {plan.period && <span className="text-gray-400 text-sm mb-1">{plan.period}</span>}
                            </div>

                            <ul className="space-y-4 mb-8 text-left flex-grow">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                        <Check size={16} className="text-green-400 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full btn mt-auto ${plan.recommended ? 'btn-primary' : 'btn-secondary'}`}>
                                Get Started
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
