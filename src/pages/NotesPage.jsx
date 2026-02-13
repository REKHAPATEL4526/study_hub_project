
import { motion } from 'framer-motion';
import { FileText, Download, Eye } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const notes = [
    { title: "Quantitative Aptitude Formulas", subject: "Maths", pages: 12, size: "2.4 MB" },
    { title: "Indian Polity: Constitution", subject: "General Awareness", pages: 25, size: "4.1 MB" },
    { title: "English Grammar Rules 101", subject: "English", pages: 18, size: "1.8 MB" },
    { title: "Monthly Current Affairs - Jan", subject: "Current Affairs", pages: 40, size: "5.5 MB" },
    { title: "Reasoning Puzzles Set", subject: "Reasoning", pages: 15, size: "3.2 MB" },
    { title: "History: Ancient India", subject: "General Awareness", pages: 30, size: "6.0 MB" },
];

const NotesPage = () => {
    return (
        <div className="min-h-screen bg-[#0F172A] pb-20">
            <PageHeader
                title="Study Notes"
                subtitle="High-quality, concise PDF notes for quick revision and deep learning."
            />

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notes.map((note, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-[#1E293B] border border-white/5 rounded-xl p-6 hover:border-sky-500/30 transition-all flex flex-col"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-red-500/10 text-red-500 rounded-lg">
                                    <FileText size={20} />
                                </div>
                                <span className="text-xs font-mono bg-white/5 px-2 py-1 rounded text-gray-400 border border-white/5">{note.subject}</span>
                            </div>

                            <h3 className="text-lg font-bold mb-1 text-white">{note.title}</h3>
                            <div className="text-xs text-gray-500 mb-6 flex gap-3">
                                <span>{note.pages} Pages</span>
                                <span className="text-gray-700">•</span>
                                <span>{note.size}</span>
                            </div>

                            <div className="mt-auto flex gap-3">
                                <button className="flex-1 btn bg-white/5 hover:bg-white/10 text-sm py-2.5 flex items-center justify-center gap-2 rounded-lg border border-white/5 transition-colors text-gray-300">
                                    <Eye size={16} /> Preview
                                </button>
                                <button className="flex-1 btn bg-sky-600 hover:bg-sky-700 text-white text-sm py-2.5 flex items-center justify-center gap-2 rounded-lg shadow-lg shadow-sky-900/20 transition-colors">
                                    <Download size={16} /> Download
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NotesPage;
