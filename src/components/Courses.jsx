import { motion } from 'framer-motion';
import { Book, Train, Monitor, Award, ArrowRight } from 'lucide-react';

const courses = [
    {
        id: 1,
        title: 'SSC Exams',
        desc: 'Complete preparation for CGL, CHSL, and MTS with comprehensive notes.',
        icon: <Book size={40} className="text-blue-400" />,
        color: 'border-blue-500/30'
    },
    {
        id: 2,
        title: 'Railway Exams',
        desc: 'Target NTPC and Group D with specialized mock tests and previous papers.',
        icon: <Train size={40} className="text-purple-400" />,
        color: 'border-purple-500/30'
    },
    {
        id: 3,
        title: 'Computer Instructor',
        desc: 'Deep dive into computer science for state-level instructor exams.',
        icon: <Monitor size={40} className="text-pink-400" />,
        color: 'border-pink-500/30'
    },
    {
        id: 4,
        title: '1st Grade Teacher',
        desc: 'Pedagogy and subject-specific guidance for aiming top ranks.',
        icon: <Award size={40} className="text-amber-400" />,
        color: 'border-amber-500/30'
    }
];

const Courses = () => {
    return (
        <section className="py-20 bg-black/20" id="courses">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="section-title">Explore Our Courses</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Tailored study material designed by experts to help you crack your dream government exam.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map((course, index) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`card group hover:border-opactiy-100 ${course.color}`}
                        >
                            <div className="mb-6 p-4 rounded-full bg-white/5 w-max group-hover:bg-white/10 transition-colors">
                                {course.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                {course.desc}
                            </p>
                            <a href="#" className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-white transition-colors">
                                View Details <ArrowRight size={16} />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Courses;
