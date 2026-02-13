
import { Mail, Phone, MapPin, Clock, Send, User, AtSign, MessageSquare } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const ContactPage = () => {
    const contactCards = [
        {
            icon: <Mail size={24} />,
            title: "Email Us",
            value: "support@studyhub.com",
            sub: "We reply within 24 hours",
            color: "text-sky-400",
            bg: "bg-sky-500/10"
        },
        {
            icon: <Phone size={24} />,
            title: "Call Us",
            value: "+91 98765 43210",
            sub: "Mon-Fri, 9am - 6pm",
            color: "text-emerald-400",
            bg: "bg-emerald-500/10"
        },
        {
            icon: <MapPin size={24} />,
            title: "Visit Office",
            value: "Tech Park, Bengaluru",
            sub: "Karnataka, India - 560100",
            color: "text-purple-400",
            bg: "bg-purple-500/10"
        },
        {
            icon: <Clock size={24} />,
            title: "Working Hours",
            value: "9:00 AM - 6:00 PM",
            sub: "Monday to Saturday",
            color: "text-orange-400",
            bg: "bg-orange-500/10"
        }
    ];

    return (
        <div className="w-full bg-[#0F172A] min-h-screen">
            {/* HERO SECTION */}
            <section className="mb-16">
                <PageHeader
                    title="Contact Support"
                    subtitle="Have a query? We are here to help you 24/7."
                />
            </section>

            <div className="container mx-auto px-6 max-w-6xl pb-20">

                {/* 1. CONTACT INFO CARDS SECTION */}
                <section className="mb-20">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactCards.map((card, index) => (
                            <div key={index} className="bg-[#1E293B] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center hover:border-sky-500/30 transition-all shadow-lg shadow-black/20 group h-full">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${card.bg} ${card.color} group-hover:scale-110 transition-transform`}>
                                    {card.icon}
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">{card.title}</h3>
                                <p className="text-gray-200 font-medium mb-1">{card.value}</p>
                                <p className="text-gray-500 text-sm">{card.sub}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 2. CONTACT FORM SECTION */}
                <section className="max-w-3xl mx-auto">
                    <div className="bg-[#1E293B] border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                        {/* Decorative Background Blur */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none"></div>

                        <div className="text-center mb-10 relative z-10">
                            <h2 className="text-3xl font-bold text-white mb-3">Send us a Message</h2>
                            <p className="text-gray-400">Fill out the form below and we'll get back to you shortly.</p>
                        </div>

                        <form className="space-y-6 relative z-10 w-full">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                            <User size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            className="w-full bg-[#0F172A] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                            <AtSign size={18} />
                                        </div>
                                        <input
                                            type="email"
                                            className="w-full bg-[#0F172A] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Subject</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                        <MessageSquare size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        className="w-full bg-[#0F172A] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none"
                                        placeholder="Course Inquiry / Support"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300 ml-1">Message</label>
                                <textarea
                                    rows="5"
                                    className="w-full bg-[#0F172A] border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none resize-none"
                                    placeholder="How can we help you today?"
                                ></textarea>
                            </div>

                            <button className="btn btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg font-semibold shadow-xl shadow-sky-900/20 hover:shadow-sky-900/40 transform hover:-translate-y-1 transition-all">
                                Send Message <Send size={20} />
                            </button>
                        </form>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default ContactPage;
