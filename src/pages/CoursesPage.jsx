
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Train, Building2, Briefcase, GraduationCap, ArrowRight, Shield, BookOpen } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const courses = [
    {
        id: 'ssc',
        title: 'SSC Exams',
        desc: 'CGL, CHSL, MTS, CPO',
        icon: <Briefcase size={32} />,
        color: 'text-sky-400',
        bg: 'bg-sky-500/10',
        border: 'hover:border-sky-500/50'
    },
    {
        id: 'banking',
        title: 'Banking',
        desc: 'IBPS PO, SBI Clerk, RBI',
        icon: <Building2 size={32} />,
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        border: 'hover:border-blue-500/50'
    },
    {
        id: 'railway',
        title: 'Railways',
        desc: 'NTPC, Group D, ALP',
        icon: <Train size={32} />,
        color: 'text-cyan-400',
        bg: 'bg-cyan-500/10',
        border: 'hover:border-cyan-500/50'
    },
    {
        id: 'state',
        title: 'State Exams',
        desc: 'PSC, Police, Patwari',
        icon: <GraduationCap size={32} />,
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        border: 'hover:border-emerald-500/50'
    },
    {
        id: 'defence',
        title: 'Defence',
        desc: 'CDS, NDA, AFCAT',
        icon: <Shield size={32} />,
        color: 'text-red-400',
        bg: 'bg-red-500/10',
        border: 'hover:border-red-500/50'
    },
    {
        id: 'teaching',
        title: 'Teaching',
        desc: 'CTET, STET, B.Ed',
        icon: <BookOpen size={32} />,
        color: 'text-pink-400',
        bg: 'bg-pink-500/10',
        border: 'hover:border-pink-500/50'
    }
];

const CoursesPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#0F172A] pt-8 pb-20">
            <PageHeader
                title="Select Your Goal"
                subtitle="Choose from a wide range of exam categories. We cover everything from central government posts to state-level entrance exams."
            />

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {courses.map((course, index) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => navigate(`/syllabus/${course.id}`)}
                            className={`group relative p-6 rounded-2xl bg-[#1E293B] border border-white/5 cursor-pointer transition-all duration-300 ${course.border} hover:-translate-y-1 hover:shadow-xl`}
                        >
                            <div className={`mb-6 w-14 h-14 rounded-xl flex items-center justify-center ${course.bg} ${course.color}`}>
                                {course.icon}
                            </div>

                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-sky-300 transition-colors">{course.title}</h3>
                            <p className="text-gray-400 text-sm mb-6">{course.desc}</p>

                            <div className="flex items-center text-sm font-medium text-gray-500 group-hover:text-sky-400 transition-colors">
                                View Syllabus <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CoursesPage;
