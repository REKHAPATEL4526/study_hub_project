import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle, AlertCircle, Award } from 'lucide-react';

const MOCK_QUESTIONS = [
    {
        id: 1,
        question: "Which particle is responsible for the mass of an atom?",
        options: ["Electron", "Proton", "Neutron", "Proton and Neutron"],
        correct: 3
    },
    {
        id: 2,
        question: "Who is known as the father of the Indian Constitution?",
        options: ["Mahatma Gandhi", "Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"],
        correct: 1
    },
    {
        id: 3,
        question: "What is the capital of Rajasthan?",
        options: ["Jodhpur", "Udaipur", "Jaipur", "Kota"],
        correct: 2
    }
];

const MockTest = () => {
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [currentQ, setCurrentQ] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(60 * 10); // 10 minutes
    const [score, setScore] = useState(0);

    useEffect(() => {
        let timer;
        if (started && !finished && timeLeft > 0) {
            timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
        } else if (timeLeft === 0) {
            submitTest();
        }
        return () => clearInterval(timer);
    }, [started, finished, timeLeft]);

    const handleOptionSelect = (qIndex, optionIndex) => {
        setAnswers({ ...answers, [qIndex]: optionIndex });
    };

    const submitTest = () => {
        let newScore = 0;
        MOCK_QUESTIONS.forEach((q, index) => {
            if (answers[index] === q.correct) {
                newScore += 2; // +2 for correct
            }
        });
        setScore(newScore);
        setFinished(true);
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <section className="py-20" id="mock-test">
            <div className="container mx-auto px-6 max-w-4xl">
                <h2 className="section-title">Live Mock Test</h2>

                {!started && !finished && (
                    <div className="text-center bg-white/5 p-10 rounded-2xl border border-white/10 backdrop-blur-md">
                        <h3 className="text-2xl font-bold mb-4">Ready to test your knowledge?</h3>
                        <p className="text-gray-400 mb-8">
                            Take our free mini mock test for General Awareness.
                            <br />10 Minutes • 3 Questions • 6 Marks
                        </p>
                        <button
                            onClick={() => setStarted(true)}
                            className="btn btn-primary text-lg px-8"
                        >
                            Start Now
                        </button>
                    </div>
                )}

                {started && !finished && (
                    <div className="bg-[#1a1b26] p-6 rounded-2xl border border-white/10 shadow-2xl">
                        <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                            <span className="text-gray-400">Question {currentQ + 1} of {MOCK_QUESTIONS.length}</span>
                            <div className={`flex items-center gap-2 font-mono text-xl ${timeLeft < 60 ? 'text-red-500' : 'text-green-400'}`}>
                                <Clock size={20} /> {formatTime(timeLeft)}
                            </div>
                        </div>

                        <div className="mb-8">
                            <h4 className="text-xl font-semibold mb-6">{MOCK_QUESTIONS[currentQ].question}</h4>
                            <div className="space-y-3">
                                {MOCK_QUESTIONS[currentQ].options.map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleOptionSelect(currentQ, idx)}
                                        className={`w-full text-left p-4 rounded-lg border transition-all ${answers[currentQ] === idx
                                                ? 'bg-blue-600/20 border-blue-500 text-blue-200'
                                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                                            }`}
                                    >
                                        <span className="inline-block w-6 h-6 rounded-full border border-current text-center text-xs leading-6 mr-3">
                                            {String.fromCharCode(65 + idx)}
                                        </span>
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-between mt-8">
                            <button
                                onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
                                className="btn btn-secondary"
                                disabled={currentQ === 0}
                            >
                                Previous
                            </button>

                            {currentQ === MOCK_QUESTIONS.length - 1 ? (
                                <button onClick={submitTest} className="btn btn-primary bg-green-600 hover:bg-green-700">
                                    Submit Test
                                </button>
                            ) : (
                                <button
                                    onClick={() => setCurrentQ(Math.min(MOCK_QUESTIONS.length - 1, currentQ + 1))}
                                    className="btn btn-primary"
                                >
                                    Next
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {finished && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 p-8 rounded-2xl border border-green-500/30 mb-12">
                            <Award size={60} className="mx-auto text-yellow-400 mb-4" />
                            <h3 className="text-3xl font-bold mb-2">Test Submitted!</h3>
                            <p className="text-gray-400 mb-6">You scored</p>
                            <div className="text-5xl font-black text-white mb-2">
                                {score} <span className="text-2xl text-gray-500">/ {MOCK_QUESTIONS.length * 2}</span>
                            </div>
                            <p className="text-sm text-gray-400">
                                {score === MOCK_QUESTIONS.length * 2 ? "Perfect Score! 🌟" : "Keep Practicing! 💪"}
                            </p>

                            <button
                                onClick={() => {
                                    setStarted(false);
                                    setFinished(false);
                                    setScore(0);
                                    setTimeLeft(600);
                                    setAnswers({});
                                    setCurrentQ(0);
                                }}
                                className="mt-6 text-blue-400 hover:text-blue-300 underline"
                            >
                                Retake Test
                            </button>
                        </div>

                        {/* Recommended Courses Cards */}
                        <h3 className="text-2xl font-bold mb-6 text-left">Recommended for You</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="card text-left bg-gradient-to-r from-blue-900/20 to-blue-800/20 border-blue-500/30">
                                <h4 className="text-xl font-bold mb-2">SSC CGL Mastery</h4>
                                <p className="text-gray-400 mb-4 text-sm">Full course with 100+ Mock Tests</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold">₹999</span>
                                    <button className="px-4 py-2 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-500 transition">Buy Now</button>
                                </div>
                            </div>
                            <div className="card text-left bg-gradient-to-r from-purple-900/20 to-purple-800/20 border-purple-500/30">
                                <h4 className="text-xl font-bold mb-2">Rajasthan GK Special</h4>
                                <p className="text-gray-400 mb-4 text-sm">For 1st Grade & all state exams</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold">₹499</span>
                                    <button className="px-4 py-2 bg-purple-600 rounded-lg text-white font-semibold hover:bg-purple-500 transition">Buy Now</button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default MockTest;
