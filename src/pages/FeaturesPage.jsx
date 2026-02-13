
import { motion } from 'framer-motion';
import { Smartphone, Moon, Zap, Target, Layers, Layout, Video, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const FeaturesPage = () => {
    const features = [
        { icon: <Layout />, title: "Structured Content", desc: "Exam-wise categorized syllabus and notes for focused learning." },
        { icon: <Zap />, title: "Instant Analysis", desc: "Get detailed performance reports immediately after every quiz." },
        { icon: <Moon />, title: "Dark Mode UI", desc: "Reduce eye strain during late-night study sessions." },
        { icon: <Target />, title: "Goal Tracking", desc: "Set daily goals and track your preparation consistency." },
        { icon: <Smartphone />, title: "Mobile Friendly", desc: "Study on the go with our fully responsive interface." },
        { icon: <Layers />, title: "Exam Notes", desc: "In-depth revision notes covering all major exam topics." },
        { icon: <Video />, title: "Video Lectures", desc: "Expert-led video sessions for difficult concepts." },
        { icon: <Users />, title: "Community", desc: "Connect with peers and discuss doubts in real-time." }
    ];

    return (
        <div className="min-h-screen bg-[#0F172A] pb-20">
            <PageHeader
                title="Platform Features"
                subtitle="Everything you need to excel in your preparation journey, grouped into one powerful platform."
            />

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            className="p-6 rounded-2xl bg-[#1E293B] border border-white/5 hover:border-sky-500/30 hover:bg-[#202e42] transition-all group"
                        >
                            <div className="mb-5 p-3 bg-white/5 rounded-xl w-fit text-sky-400 group-hover:text-white group-hover:bg-sky-500 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturesPage;
