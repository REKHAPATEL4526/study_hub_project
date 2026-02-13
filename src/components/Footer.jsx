import { Twitter, Send, MapPin, Mail, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-[#020617] text-gray-400 border-t border-slate-800 font-sans relative overflow-hidden">
            {/* Subtle background glow for 'non-boring' feel */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 py-16 relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    {/* 1. Brand Info */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="p-2 bg-sky-500/10 rounded-lg group-hover:bg-sky-500/20 transition-colors">
                                <BookOpen size={24} className="text-sky-400" />
                            </div>
                            <span className="text-2xl font-bold text-white tracking-tight">
                                Study<span className="text-sky-400">Hub</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
                            Your ultimate companion for cracking competitive exams. Smart notes, real-time analytics, and expert guidance all in one place.
                        </p>
                        <div className="flex items-center gap-2 mt-4 text-xs font-semibold px-3 py-1 bg-slate-800/50 rounded-full w-fit border border-slate-700 text-slate-300">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                            Server Status: Online
                        </div>
                    </div>

                    {/* 2. Quick Links */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Quick Links <span className="h-1 w-8 bg-sky-500 rounded-full"></span>
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'Courses', path: '/courses' },
                                { name: 'Notes', path: '/notes' },
                                { name: 'Contact Support', path: '/contact' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="inline-flex items-center gap-2 text-sm hover:text-sky-400 hover:translate-x-1 transition-all duration-300"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600 transition-colors"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3. Exams */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Exams <span className="h-1 w-8 bg-indigo-500 rounded-full"></span>
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'SSC CGL & CHSL', path: '/syllabus/ssc' },
                                { name: 'Banking & IBPS', path: '/syllabus/banking' },
                                { name: 'Railways RRB', path: '/syllabus/railway' },
                                { name: 'State PSC Exams', path: '/syllabus/state' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="inline-flex items-center gap-2 text-sm hover:text-indigo-400 hover:translate-x-1 transition-all duration-300"
                                    >
                                        <ArrowRight size={12} className="opacity-0 -ml-4 hover:opacity-100 hover:ml-0 transition-all text-indigo-400" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 4. Social Connect */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Stay Connected</h4>
                        <div className="space-y-4">
                            <a
                                href="#"
                                className="flex items-center gap-4 p-4 rounded-xl bg-[#1E293B] border border-slate-700/50 hover:border-sky-500/50 hover:bg-slate-800 transition-all group"
                            >
                                <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                    <Send size={20} />
                                </div>
                                <div>
                                    <div className="text-white font-bold text-sm">Join Telegram</div>
                                    <div className="text-xs text-sky-400 group-hover:underline">@StudyHubOfficial</div>
                                </div>
                            </a>

                            <a
                                href="#"
                                className="flex items-center gap-4 p-4 rounded-xl bg-[#1E293B] border border-slate-700/50 hover:border-white/20 hover:bg-slate-800 transition-all group"
                            >
                                <div className="p-3 bg-white/5 rounded-lg text-white group-hover:bg-white group-hover:text-black transition-colors">
                                    <Twitter size={20} />
                                </div>
                                <div>
                                    <div className="text-white font-bold text-sm">Follow on X</div>
                                    <div className="text-xs text-slate-400 group-hover:text-white transition-colors">@StudyHub_Updates</div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>© 2026 StudyHub Education Pvt Ltd. All rights reserved.</p>
                    <div className="flex items-center gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <div className="flex items-center gap-2">
                            <MapPin size={12} />
                            <span>Made in Bengaluru, India</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
