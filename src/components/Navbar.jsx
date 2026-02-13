import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import SignUpModal from './SignUpModal';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'Features', path: '/features' },
        { name: 'Notes', path: '/notes' },
        { name: 'Quizzes', path: '/quizzes' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <>
            <SignUpModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled || isOpen
                    ? 'bg-[#020617]/90 backdrop-blur-xl border-b border-white/5 py-3 shadow-md'
                    : 'bg-transparent py-5 border-transparent'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group z-50">
                        <div className="bg-gradient-to-tr from-sky-500 to-blue-600 p-2 rounded-lg shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
                            <BookOpen size={22} className="text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-white transition-colors">
                            Study<span className="text-sky-400">Hub</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors relative ${isActive(link.path)
                                    ? 'text-sky-400 font-bold'
                                    : 'text-gray-300 hover:text-white'
                                    }`}
                            >
                                {link.name}
                                {isActive(link.path) && (
                                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-sky-400 rounded-full"></span>
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden lg:block">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="btn btn-primary py-2 px-5 text-sm shadow-lg shadow-sky-500/10 hover:shadow-sky-500/25 text-white"
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden transition-colors z-50 text-white"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Mobile Menu Overlay */}
                    <div
                        className={`fixed inset-0 bg-[#020617] z-40 flex flex-col items-center justify-center gap-8 transition-all duration-300 lg:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                            }`}
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-2xl font-medium ${isActive(link.path) ? 'text-sky-400' : 'text-gray-300'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={() => {
                                setIsOpen(false);
                                setIsModalOpen(true);
                            }}
                            className="btn btn-primary mt-4 py-3 px-8 text-lg text-white"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
