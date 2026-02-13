import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Rahul Sharma",
        role: "Selected in SSC CGL",
        text: "The mock tests were exactly like the real exam. The analysis helped me improve my weak areas significantly."
    },
    {
        name: "Priya Singh",
        role: "Computer Instructor",
        text: "The technical notes for the Computer Instructor exam are the best available online. Highly recommended!"
    },
    {
        name: "Amit Patel",
        role: "Railway Group D",
        text: "Thanks to the Study Hub team for their constant support and high-quality study material."
    }
];

const Testimonials = () => {
    return (
        <section className="py-20 bg-black/30">
            <div className="container mx-auto px-6">
                <h2 className="section-title">Success Stories</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="card relative pt-12"
                        >
                            <div className="absolute top-[-20px] left-8 w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg">
                                <Quote size={20} />
                            </div>
                            <p className="text-gray-300 mb-6 italic">"{t.text}"</p>
                            <div className="mt-auto">
                                <h4 className="font-bold text-lg">{t.name}</h4>
                                <span className="text-sm text-primary">{t.role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
