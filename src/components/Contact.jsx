import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section className="py-20" id="contact">
            <div className="container mx-auto px-6">
                <h2 className="section-title">Get in Touch</h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-bold mb-4">Have questions?</h3>
                        <p className="text-gray-400 mb-8">
                            Reach out to us for any queries regarding courses, mock tests, or technical support.
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-blue-400">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold">Email Us</h4>
                                <p className="text-gray-400">support@studyhub.com</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-green-400">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold">Call Us</h4>
                                <p className="text-gray-400">+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-red-400">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold">Visit Us</h4>
                                <p className="text-gray-400">Jaipur, Rajasthan, India</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="card bg-white/5 border-white/10"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-300">Name</label>
                                <input type="text" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
                                <input type="email" placeholder="john@example.com" />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2 text-gray-300">Subject</label>
                            <input type="text" placeholder="Course Inquiry" />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 text-gray-300">Message</label>
                            <textarea rows="4" placeholder="How can we help you?"></textarea>
                        </div>

                        <button className="btn btn-primary w-full flex items-center justify-center gap-2">
                            Send Message <Send size={18} />
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
