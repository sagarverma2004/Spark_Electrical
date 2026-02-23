import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { IoIosTime } from "react-icons/io";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const optionsList = [
    "Emergency Repair",
    "Residential Electrical",
    "Commercial Electrical",
    "LED Lighting Installation",
    "Electrical Panel Upgrade",
];

const containerVariant = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.2,
        },
    },
};

const leftCardVariant = {
    hidden: { opacity: 0, x: -60 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut", delay: 0.2  },
    },
};

const formVariant = {
    hidden: { opacity: 0, x: 60 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.7, ease: "easeOut", delay: 0.2  },
    },
};

const dropdownVariant = {
    hidden: { opacity: 0, y: -10 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.3 },
    },
    exit: {
        opacity: 0,
        y: -10,
        transition: { duration: 0.2 },
    },
};

function ContactForm() {
    const [selected, setSelected] = useState([]);
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleSelect = (value) => {
        if (selected.includes(value)) {
            setSelected(selected.filter((item) => item !== value));
        } else {
            setSelected([...selected, value]);
        }
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!dropdownRef.current?.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <div className="py-12 md:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    variants={containerVariant}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-col lg:flex-row gap-12 lg:gap-16"
                >
                    {/* LEFT SIDE */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-6 lg:mt-20">

                        <motion.div variants={leftCardVariant} className="bg-[#F6F2EE] p-6 md:p-8 rounded-md">
                            <h3 className="flex items-center gap-3 font-bold mb-4 text-sm md:text-lg">
                                <FaPhone className="text-orange-600 text-xl" />
                                Call us Now
                            </h3>
                            <h1 className="text-xl md:text-3xl font-bold mb-3">
                                (555) 123-4567
                            </h1>
                            <p className="text-sm text-gray-600">
                                24/7 Emergency Service Available
                            </p>
                        </motion.div>

                        <motion.div variants={leftCardVariant} className="bg-[#F6F2EE] p-6 md:p-8 rounded-md">
                            <h3 className="flex items-center gap-3 font-bold mb-4">
                                <MdEmail className="text-orange-600 text-2xl" />
                                Email Us
                            </h3>
                            <h1 className="text-lg md:text-2xl font-bold mb-3 wrap-break-words">
                                info@sparkelectrical.com
                            </h1>
                            <p className="text-sm text-gray-600">
                                We respond within 4 hours.
                            </p>
                        </motion.div>

                        <motion.div variants={leftCardVariant} className="bg-[#F6F2EE] p-6 md:p-8 rounded-md">
                            <h3 className="flex items-center gap-3 font-bold mb-4">
                                <IoIosTime className="text-orange-600 text-2xl" />
                                Business Hours
                            </h3>
                            <h1 className="text-lg md:text-2xl font-bold mb-3">
                                Mon - Sun: 7:00 AM - 6:00 PM
                            </h1>
                            <p className="text-sm text-gray-600">
                                Emergency services 24/7
                            </p>
                        </motion.div>
                    </div>

                    {/* RIGHT SIDE FORM */}
                    <motion.div variants={formVariant} className="w-full lg:w-1/2">
                        <form>
                            <div className="bg-white p-6 sm:p-8 lg:p-10 border border-gray-300 rounded-md shadow-sm">
                                <h2 className="text-xl md:text-2xl font-bold mb-6">
                                    Request Your Free Quote
                                </h2>

                                {/* Inputs */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <input type="text" placeholder="First Name"
                                        className="px-4 py-2 border border-gray-400 rounded-md focus:ring-2 focus:ring-orange-300 outline-none" />
                                    <input type="text" placeholder="Last Name"
                                        className="px-4 py-2 border border-gray-400 rounded-md focus:ring-2 focus:ring-orange-300 outline-none" />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
                                    <input type="email" placeholder="Email"
                                        className="px-4 py-2 border border-gray-400 rounded-md focus:ring-2 focus:ring-orange-300 outline-none" />
                                    <input type="text" placeholder="Phone Number"
                                        className="px-4 py-2 border border-gray-400 rounded-md focus:ring-2 focus:ring-orange-300 outline-none" />
                                </div>

                                {/* Dropdown */}
                                <div
                                    ref={dropdownRef}
                                    onClick={() => setOpen(!open)}
                                    className="mt-6 px-4 py-3 border border-gray-400 rounded-md relative cursor-pointer"
                                >
                                    <div className="text-gray-500">
                                        {selected.length === 0 ? "Select Service" : "Add More Services"}
                                    </div>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {selected.map((item, index) => (
                                            <div key={index}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleSelect(item);
                                                }}
                                                className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm">
                                                {item} ❌
                                            </div>
                                        ))}
                                    </div>

                                    <AnimatePresence>
                                        {open && (
                                            <motion.div
                                                variants={dropdownVariant}
                                                initial="hidden"
                                                animate="show"
                                                exit="exit"
                                                className="absolute left-0 top-full mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg z-10 max-h-60 overflow-y-auto"
                                            >
                                                {optionsList.map((option, index) => (
                                                    <div key={index}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleSelect(option);
                                                        }}
                                                        className="px-4 py-2 hover:bg-gray-100">
                                                        {option}
                                                    </div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Message */}
                                <textarea rows="5"
                                    placeholder="Describe your project..."
                                    className="mt-6 w-full px-4 py-3 border border-gray-400 rounded-md focus:ring-2 focus:ring-orange-300 outline-none resize-none"
                                />

                                {/* Button */}
                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="mt-8 w-full sm:w-auto px-8 py-3 bg-orange-600 text-white font-semibold rounded-md hover:bg-orange-700 transition"
                                >
                                    Submit
                                </motion.button>

                            </div>
                        </form>
                    </motion.div>

                </motion.div>
            </div>
        </div>
    );
}

export default ContactForm;
