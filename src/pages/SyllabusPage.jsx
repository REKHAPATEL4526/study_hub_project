
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator, Brain, Languages, Globe, Monitor, ChevronRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const syllabusData = {
    ssc: {
        title: "SSC Exams Syllabus",
        subtitle: "Comprehensive coverage for CGL, CHSL, and other Staff Selection Commission exams.",
        subjects: [
            { id: 'maths', title: 'Quantitative Aptitude', icon: <Calculator size={24} />, topics: "Arithmetic, Algebra, Geometry, Trigonometry, Data Interpretation" },
            { id: 'reasoning', title: 'General Intelligence', icon: <Brain size={24} />, topics: "Analogies, Series, Coding-Decoding, Mirror Images, Puzzles" },
            { id: 'english', title: 'English Language', icon: <Languages size={24} />, topics: "Grammar, Vocabulary, Comprehension, Idioms & Phrases" },
            { id: 'gk', title: 'General Awareness', icon: <Globe size={24} />, topics: "History, Polity, Geography, Current Affairs, General Science" }
        ]
    },
    banking: {
        title: "Banking Exams Syllabus",
        subtitle: "Targeted preparation for IBPS PO, Clerk, SBI, and RBI Grade B exams.",
        subjects: [
            { id: 'maths', title: 'Data Analysis & DI', icon: <Calculator size={24} />, topics: "Simplification, Number Series, Quadratic Eq, DI Sets" },
            { id: 'reasoning', title: 'Reasoning Ability', icon: <Brain size={24} />, topics: "Seating Arrangement, Puzzles, Syllogism, Blood Relations" },
            { id: 'english', title: 'English Language', icon: <Languages size={24} />, topics: "Reading Comprehension, Cloze Test, Para Jumbles, Error Spotting" },
            { id: 'computer', title: 'Computer Aptitude', icon: <Monitor size={24} />, topics: "Hardware, Software, Internet, Networking, DBMS" }
        ]
    }
};

const defaultSyllabus = {
    title: "General Syllabus",
    subtitle: "Standard subjects covered in most competitive exams.",
    subjects: [
        { id: 'maths', title: 'Quantitative Aptitude', icon: <Calculator size={24} />, topics: "Basic arithmetic, algebra, and commercial mathematics." },
        { id: 'reasoning', title: 'Logical Reasoning', icon: <Brain size={24} />, topics: "Verbal and non-verbal reasoning capabilities." },
        { id: 'gk', title: 'General Knowledge', icon: <Globe size={24} />, topics: "Current affairs, history, geography and general science." },
        { id: 'english', title: 'English / Hindi', icon: <Languages size={24} />, topics: "Basic grammar, vocabulary and comprehension skills." }
    ]
};

const SyllabusPage = () => {
    const { examId } = useParams();
    const data = syllabusData[examId] || defaultSyllabus;

    return (
        <div className="min-h-screen bg-[#0F172A] pb-20">
            <div className="container mx-auto px-6 pt-4 pb-4">
                <Link to="/courses" className="text-sm text-gray-500 hover:text-white transition-colors inline-flex items-center gap-1 mb-4">
                    <ChevronRight size={14} className="rotate-180" /> Back to Courses
                </Link>
            </div>

            <PageHeader title={data.title} subtitle={data.subtitle} />

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {data.subjects.map((subject, index) => (
                        <motion.div
                            key={subject.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-[#1E293B] border border-white/5 rounded-2xl p-8 hover:border-sky-500/30 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>

                            <div className="flex items-start gap-5">
                                <div className="p-4 bg-sky-500/10 text-sky-400 rounded-xl group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                                    {subject.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 text-white">{subject.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{subject.topics}</p>
                                    <Link to="/notes" className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1">
                                        Explore Notes <ChevronRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SyllabusPage;
