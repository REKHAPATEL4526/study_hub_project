
import { motion } from 'framer-motion';
import { PlayCircle, Clock, Trophy, BarChart2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const quizzes = [
    { title: "Percentage & Profit Loss", topic: "Maths", questions: 20, time: "15 mins", difficulty: "Medium" },
    { title: "Indian Geography Basics", topic: "GK", questions: 25, time: "10 mins", difficulty: "Easy" },
    { title: "Syllogism & Inequality", topic: "Reasoning", questions: 15, time: "12 mins", difficulty: "Hard" },
    { title: "Error Detection", topic: "English", questions: 20, time: "10 mins", difficulty: "Medium" },
    { title: "Current Affairs Weekly", topic: "GK", questions: 30, time: "20 mins", difficulty: "Medium" },
    { title: "Computer Basics", topic: "Computer", questions: 15, time: "10 mins", difficulty: "Easy" },
];

const QuizzesPage = () => {
    return (
        <div className="min-h-screen bg-[#0F172A] pb-20">
            <PageHeader
                title="Daily Quizzes"
                subtitle="Test your knowledge with topic-wise quizzes and get instant performance analysis."
            />

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map((quiz, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-[#1E293B] border border-white/5 rounded-2xl p-6 hover:border-sky-500/30 transition-all group"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 rounded-full bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                    <Trophy size={24} />
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className="text-xs font-bold text-gray-400 bg-white/5 px-2 py-1 rounded border border-white/5">{quiz.topic}</span>
                                    <span className={`text-xs font-bold px-2 py-1 rounded border ${quiz.difficulty === 'Easy' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' :
                                        quiz.difficulty === 'Medium' ? 'text-yellow-400 border-yellow-500/20 bg-yellow-500/5' :
                                            'text-red-400 border-red-500/20 bg-red-500/5'
                                        }`}>{quiz.difficulty}</span>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold mb-4 text-white group-hover:text-sky-300 transition-colors">{quiz.title}</h3>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="flex items-center gap-2 text-sm text-gray-400 bg-white/5 p-2 rounded-lg justify-center">
                                    <BarChart2 size={16} /> {quiz.questions} Qs
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-400 bg-white/5 p-2 rounded-lg justify-center">
                                    <Clock size={16} /> {quiz.time}
                                </div>
                            </div>

                            <button className="btn btn-primary w-full py-3 text-sm font-semibold shadow-none hover:shadow-lg hover:shadow-sky-500/20">
                                Start Quiz
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default QuizzesPage;
