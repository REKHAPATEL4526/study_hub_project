import { motion } from 'framer-motion';
import { Code, Database, Globe, Server, Cpu, Wifi } from 'lucide-react';

const techs = [
    { name: 'Web Dev', icon: <Globe size={30} className="text-blue-400" /> },
    { name: 'Database', icon: <Database size={30} className="text-green-400" /> },
    { name: 'Programming', icon: <Code size={30} className="text-yellow-400" /> },
    { name: 'Networking', icon: <Wifi size={30} className="text-red-400" /> },
    { name: 'Hardware', icon: <Cpu size={30} className="text-purple-400" /> },
    { name: 'Backend', icon: <Server size={30} className="text-orange-400" /> },
];

const TechStack = () => {
    return (
        <section className="py-20 bg-white/5">
            <div className="container mx-auto px-6 text-center">
                <h2 className="section-title">Tech Stack Covered</h2>
                <p className="text-gray-400 mb-12">
                    Master the core technologies required for Computer Instructor & Technical Exams.
                </p>

                <div className="flex flex-wrap justify-center gap-8">
                    {techs.map((tech, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="px-8 py-6 rounded-2xl bg-[#0f1016] border border-white/5 flex flex-col items-center gap-4 hover:border-purple-500/50 transition-colors cursor-pointer min-w-[150px]"
                        >
                            <div className="p-3 bg-white/5 rounded-full">
                                {tech.icon}
                            </div>
                            <span className="font-semibold text-gray-300">{tech.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
