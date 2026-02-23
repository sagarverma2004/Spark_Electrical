import { useState, useEffect } from "react";
import { BsFillLightningChargeFill } from "react-icons/bs";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        setIsOpen(false);
    }, [pathname]);
    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Projects", path: "/projects" },
        { name: "Careers", path: "/careers" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2  }}
            className="absolute top-0 left-0 w-full z-50 bg-transparent overflow-hidden"
        >
            <div className="max-w-7xl mx-auto h-20 md:h-24 flex items-center justify-between px-9">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-md z-50">
                    <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ type: "tween", stiffness: 300, delay: 0.2  }}
                    >
                        <BsFillLightningChargeFill className="text-orange-600 text-xl" />
                    </motion.div>
                    <motion.h1
                        whileHover={{ rotate: 5 }}
                        className="font-bold text-white">Spark Electrical</motion.h1>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8 text-white">
                    {navLinks.map((link, index) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{scale:1.2 , rotate:2}}
                            className="relative group"
                        >
                            <Link
                                to={link.path}
                                className="font-medium hover:text-orange-400 transition-colors"
                            >
                                {link.name}
                            </Link>

                            {/* Underline Animation */}
                            <motion.span
                                layoutId="underline"
                                className="absolute left-0 -bottom-1 h-0.5 w-0 bg-orange-500 group-hover:w-full transition-all duration-300"
                            />
                        </motion.div>
                    ))}

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, delay: 0.2  }}
                        className="px-7 py-3 bg-white text-black font-semibold hover:bg-orange-600 hover:text-white transition-all rounded-md"
                    >
                        Get Free Quotes
                    </motion.button>
                </nav>

                {/* Mobile Toggle */}
                <motion.button
                    whileTap={{ scale: 0.8 }}
                    className="lg:hidden text-white text-2xl z-50"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <HiX /> : <HiMenuAlt3 />}
                </motion.button>

                {/* Mobile Sidebar */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ x: "100%", opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: "100%", opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut", delay: 0.2  }}
                            className="fixed inset-0 bg-black/95 lg:hidden flex flex-col items-center justify-center gap-8 text-white z-40"
                        >
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Link
                                        to={link.path}
                                        className="text-2xl font-semibold hover:text-orange-500"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-4 bg-orange-600 text-white font-bold rounded-md"
                            >
                                Get Free Quotes
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </motion.header>
    );
}

export default Header;
