
import { motion } from 'framer-motion';
import { PieChart, CheckCircle, TrendingUp, AlertCircle, BookOpen, Clock, Award } from 'lucide-react';

const DashboardPage = () => {
    return (
        <div className="min-h-screen bg-[#0F172A] pb-20">
            <div className="pt-8 pb-8 container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/5 pb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Welcome, Student 👋</h1>
                        <p className="text-gray-400 mt-2">Your learning journey is on track. Keep it up!</p>
                    </div>
                    <div className="bg-[#1E293B] px-6 py-3 rounded-xl border border-white/5 flex items-center gap-3">
                        <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500">
                            <Award size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Streak</div>
                            <div className="text-xl font-bold text-white">12 Days 🔥</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Quizzes", val: "24", icon: <CheckCircle className="text-emerald-400" size={20} /> },
                        { label: "Avg. Score", val: "78%", icon: <TrendingUp className="text-sky-400" size={20} /> },
                        { label: "Questions", val: "450+", icon: <BookOpen className="text-purple-400" size={20} /> },
                        { label: "Pending", val: "03", icon: <AlertCircle className="text-yellow-400" size={20} /> },
                    ].map((stat, i) => (
                        <div key={i} className="bg-[#1E293B] p-5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                            <div className="flex justify-between items-start mb-3">
                                <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
                                <div className="p-1.5 rounded-lg bg-white/5">{stat.icon}</div>
                            </div>
                            <div className="text-2xl font-bold text-white">{stat.val}</div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Progress Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Subject Proficiency */}
                        <div className="bg-[#1E293B] p-8 rounded-2xl border border-white/5">
                            <h3 className="font-bold text-lg mb-6 text-white">Subject Proficiency</h3>
                            <div className="space-y-6">
                                {[
                                    { sub: "Quantitative Aptitude", prog: 75, color: "bg-sky-500" },
                                    { sub: "General Awareness", prog: 45, color: "bg-emerald-500" },
                                    { sub: "English Language", prog: 90, color: "bg-purple-500" },
                                    { sub: "Logical Reasoning", prog: 60, color: "bg-yellow-500" }
                                ].map((item, idx) => (
                                    <div key={idx}>
                                        <div className="flex justify-between mb-2 text-sm font-medium">
                                            <span className="text-gray-300">{item.sub}</span>
                                            <span className="text-white">{item.prog}%</span>
                                        </div>
                                        <div className="h-2.5 bg-black/40 rounded-full overflow-hidden border border-white/5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${item.prog}%` }}
                                                transition={{ duration: 1, delay: 0.2 }}
                                                className={`h-full ${item.color} rounded-full`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Suggestions */}
                    <div className="space-y-6">
                        <div className="bg-[#1E293B] p-6 rounded-2xl border border-white/5">
                            <h3 className="font-bold mb-4 flex items-center gap-2 text-white">
                                <PieChart size={18} className="text-sky-400" /> Weak Areas
                            </h3>
                            <ul className="space-y-3">
                                {["Geometry (Maths)", "Indian Polity (GK)", "Phrasal Verbs (Eng)"].map((area, i) => (
                                    <li key={i} className="text-sm text-gray-300 p-3 bg-black/20 rounded-lg border border-white/5 flex justify-between items-center">
                                        {area}
                                        <span className="text-xs text-red-400 font-bold">-5%</span>
                                    </li>
                                ))}
                            </ul>
                            <button className="btn w-full mt-6 bg-sky-600/10 hover:bg-sky-600 text-sky-400 hover:text-white border border-sky-600/20 hover:border-sky-600 text-sm py-2.5 transition-all">
                                Improve Now
                            </button>
                        </div>

                        <div className="bg-gradient-to-br from-sky-900/20 to-blue-900/20 p-6 rounded-2xl border border-sky-500/10">
                            <h3 className="font-bold mb-2 text-white">Pro Tip</h3>
                            <p className="text-sm text-gray-400 leading-relaxed mb-4">
                                Solve at least 2 Mock Tests every week to improve your speed and accuracy.
                            </p>
                            <div className="h-1 w-full bg-sky-500/20 rounded-full overflow-hidden">
                                <div className="h-full w-2/3 bg-sky-500"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
