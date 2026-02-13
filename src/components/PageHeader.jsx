import { motion } from 'framer-motion';

const PageHeader = ({ title, subtitle, align = 'center' }) => {
    return (
        <div className="pt-4 pb-12 relative overflow-hidden">
            {/* Background enhancement */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-indigo-500/5 blur-[100px] -z-10 rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-200">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-gray-400 text-lg leading-relaxed">
                            {subtitle}
                        </p>
                    )}
                </motion.div>

                {/* Decorative line */}
                <div className="mt-8 h-px w-full max-w-xs mx-auto bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
            </div>
        </div>
    );
};

export default PageHeader;
