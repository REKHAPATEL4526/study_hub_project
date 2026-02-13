import { motion } from 'framer-motion';
import { UserPlus, BookOpen, PenTool, Award } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Sign Up',
        desc: 'Create your account and choose your target exam.',
        icon: <UserPlus size={24} />,
    },
    {
        id: 2,
        title: 'Study Notes',
        desc: 'Access premium notes and video lectures.',
        icon: <BookOpen size={24} />,
    },
    {
        id: 3,
        title: 'Mock Tests',
        desc: 'Practice with real-time exam simulations.',
        icon: <PenTool size={24} />,
    },
    {
        id: 4,
        title: 'Get Certified',
        desc: 'Track progress and achieve your goals.',
        icon: <Award size={24} />,
    }
];

const Process = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background Gradient Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-20 hidden md:block"></div>

            <div className="container mx-auto px-6">
                <h2 className="section-title">How It Works</h2>

                <div className="grid md:grid-cols-4 gap-8 relative z-10">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative flex flex-col items-center text-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-purple-500/20 z-10 border-4 border-[#0d0d12]">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                            <p className="text-gray-400 text-sm">{step.desc}</p>

                            {/* Connector line for mobile */}
                            {index !== steps.length - 1 && (
                                <div className="absolute bottom-[-30px] left-1/2 w-[2px] h-[30px] bg-purple-500/30 md:hidden"></div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
