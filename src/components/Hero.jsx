/* eslint-disable react/no-unescaped-entities */
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Trophy, Users, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-indigo-300 mb-8 mx-auto lg:mx-0 hover:bg-white/10 transition-colors cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            #1 Student Learning Platform
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-[1.1] tracking-tight">
            Learn Smarter. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Succeed Faster.
            </span>
          </h1>

          <p className="text-gray-400 text-lg lg:text-xl mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            One platform for notes, quizzes, and progress tracking. Elevate your learning experience with AI-driven insights and curated resources.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="btn btn-primary group">
              Start Learning
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn btn-secondary">
              Explore Features
            </button>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center lg:justify-start gap-12 text-gray-400">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Users size={24} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-xl">10k+</div>
                <div className="text-sm">Active Students</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                <BookOpen size={24} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-xl">500+</div>
                <div className="text-sm">Premium Notes</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center p-4"
        >
          {/* Main Visual */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-[40px] rotate-3 blur-3xl -z-10"></div>

          <div className="relative w-full max-w-md bg-[#0f0f13] border border-white/10 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm">
            {/* Header of the fake app interface */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.02]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <div className="text-xs text-gray-500 font-mono">dashboard.studyhub.com</div>
            </div>

            {/* Content of fake app */}
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">Hello, Student! 👋</h3>
                  <p className="text-gray-500 text-sm">You have 2 quizzes today.</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-indigo-400 mb-2"><Trophy size={20} /></div>
                  <div className="text-2xl font-bold text-white">92%</div>
                  <div className="text-xs text-gray-500">Average Score</div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="text-purple-400 mb-2"><Star size={20} /></div>
                  <div className="text-2xl font-bold text-white">14</div>
                  <div className="text-xs text-gray-500">Certificates</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 p-5 rounded-xl border border-indigo-500/20">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-white font-medium">Progress Tracker</h4>
                  <span className="text-xs text-indigo-300 bg-indigo-500/20 px-2 py-1 rounded">Weekly</span>
                </div>
                <div className="h-32 flex items-end justify-between gap-2">
                  {[40, 70, 50, 90, 60, 80, 75].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                      className="w-full bg-white/10 rounded-t-sm hover:bg-indigo-500/50 transition-colors"
                    ></motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div
            animate={{ y: [-15, 0, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute md:top-20 md:-right-4 top-0 right-0 p-4 bg-gray-900/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl z-20"
          >
            <div className="flex items-center gap-3">
              <div className="bg-green-500/20 text-green-400 p-2 rounded-lg">
                <Trophy size={24} />
              </div>
              <div>
                <div className="text-white font-bold">Physics Quiz</div>
                <div className="text-green-400 text-sm font-medium">Passed! 🎉</div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
