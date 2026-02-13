import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, BarChart, Clock, CheckCircle, ArrowRight, Star } from 'lucide-react';

const HomePage = () => {
    return (
        <div className="bg-[#0F172A] min-h-screen text-gray-200">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center pt-4 pb-12 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-sky-900/10 via-[#0F172A] to-[#0F172A]"></div>

                {/* Background Shapes */}
                <div className="absolute top-20 left-1/4 w-72 h-72 bg-sky-600/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-sky-300 mb-8 w-fit backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                            </span>
                            #1 Platform for Government Exams
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-white">
                            Learn Smarter. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-cyan-400">
                                Crack Exams Faster.
                            </span>
                        </h1>
                        <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
                            Comprehensive preparation platform for SSC, Banking, Railway, and State exams with smart analytics and premium notes.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/courses" className="btn btn-primary py-3 px-8 text-base shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30">
                                Explore Courses <ArrowRight size={18} />
                            </Link>
                            <Link to="/features" className="btn bg-white/5 border border-white/10 text-white hover:bg-white/10 py-3 px-8 text-base rounded-xl transition-all">
                                How It Works
                            </Link>
                        </div>

                        <div className="mt-12 flex items-center gap-6 text-sm text-gray-400">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-gray-600 border-2 border-[#0F172A]"></div>
                                ))}
                            </div>
                            <div>
                                <span className="text-white font-bold">10k+</span> Students Enrolled
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative z-10 bg-[#1E293B] border border-white/5 rounded-2xl p-4 shadow-2xl skew-y-3 transform hover:skew-y-0 transition-transform duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-blue-500/5 rounded-2xl"></div>
                            <div className="relative rounded-xl overflow-hidden bg-[#0F172A] border border-white/5 p-6">
                                {/* Fake UI Elements */}
                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <div className="h-2 w-24 bg-gray-700 rounded mb-2"></div>
                                        <div className="h-2 w-16 bg-gray-800 rounded"></div>
                                    </div>
                                    <div className="h-8 w-8 bg-sky-500 rounded-full"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-gray-800/50 h-24 rounded-lg"></div>
                                    <div className="bg-gray-800/50 h-24 rounded-lg"></div>
                                </div>
                                <div className="bg-sky-900/20 h-32 rounded-lg border border-sky-500/20 flex items-center justify-center text-sky-400 font-mono text-xs">
                                    Progress Charts & Analytics
                                </div>
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-10 -left-10 bg-[#1E293B] p-4 rounded-xl border border-white/10 shadow-xl flex items-center gap-3 z-20"
                        >
                            <div className="p-3 bg-yellow-500/10 rounded-full text-yellow-400">
                                <Star size={20} fill="currentColor" />
                            </div>
                            <div>
                                <div className="font-bold text-lg text-white">4.9/5</div>
                                <div className="text-gray-400 text-xs">Student Rating</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Feature Highlights */}
            <section className="py-20 bg-[#0F172A]">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: <BookOpen className="text-sky-400" size={28} />, title: "Premium Notes", desc: "Concise, exam-focused study material updated daily." },
                            { icon: <BarChart className="text-blue-400" size={28} />, title: "Smart Analytics", desc: "Track your progress with detailed performance reports." },
                            { icon: <Clock className="text-cyan-400" size={28} />, title: "Live Mock Tests", desc: "Real exam interface simulation with time management." }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="p-8 rounded-2xl bg-[#1E293B] border border-white/5 shadow-lg hover:border-sky-500/20 transition-all"
                            >
                                <div className="mb-6 p-4 bg-white/5 w-fit rounded-xl">{feature.icon}</div>
                                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 border-t border-white/5">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white">How It Works</h2>
                    <div className="grid md:grid-cols-4 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-sky-500/20 to-transparent z-0"></div>

                        {[
                            { step: "01", title: "Choose Goal", desc: "Select your target exam." },
                            { step: "02", title: "Study Plans", desc: "Follow our daily schedule." },
                            { step: "03", title: "Practice", desc: "Topic-wise quizzes & mocks." },
                            { step: "04", title: "Succeed", desc: "Analyze and improve." }
                        ].map((item, idx) => (
                            <div key={idx} className="relative z-10 group">
                                <div className="w-12 h-12 mx-auto bg-[#0F172A] border-2 border-sky-500/30 text-sky-400 rounded-full flex items-center justify-center font-bold mb-6 group-hover:bg-sky-500 group-hover:text-white transition-colors shadow-lg shadow-sky-500/5">
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-bold mb-2 text-white">{item.title}</h3>
                                <p className="text-gray-400 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
