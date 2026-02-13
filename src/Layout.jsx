
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-[#0F172A] text-gray-200 font-sans selection:bg-sky-500/30">

            {/* 1. Header is separate and fixed (inside Navbar component) */}
            <Navbar />

            {/* 2. Main Wrapper with explicit padding-top for header clearance */}
            <main className="flex-grow w-full pt-[80px] lg:pt-[100px] relative z-0">
                <Outlet />
            </main>

            {/* 3. Footer appears after main content */}
            <Footer />

        </div>
    );
};

export default Layout;
