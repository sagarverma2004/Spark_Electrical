import { FaBoltLightning } from "react-icons/fa6";
import { motion } from "framer-motion";

function Service() {

    // Parent
    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.2,
                // delayChildren: 0.2
            }
        }
    };


    // stagger-Child
    const item = {
        hidden: { opacity: 0, y: 40 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                ease: "easeOut"

            }
        }
    };

    return (
        <section className="py-12 md:py-20 px-4 bg-white overflow-hidden">
            {/* Maine 'p-8' hata kar 'py-12' kiya hai taaki side padding khatam ho jaye */}
            <div className="max-w-7xl mx-auto rounded-3xl py-12 px-0 overflow-hidden">

                {/* Header Section */}
                <motion.div
                    initial={{opacity: 0, y: 10}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 2}}
                    className="text-center mb-16 px-4">

                    <motion.span
                        initial={{ opacity: 0, x: -100, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.5, delay: 0.2  }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="block text-orange-600 text-sm md:text-md font-bold uppercase tracking-wider mb-2">
                        What We Offer
                    </motion.span>


                    <motion.h2
                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.5, delay: 0.2  }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight max-w-4xl mx-auto mb-6">
                        Comprehensive Electrical Services
                    </motion.h2>
                </motion.div>

                {/* Cards Grid - 'gap-x-0' se images sides se div ke barabar ho jayengi */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-5">

                    {/* Card 1 */}
                    <motion.div
                        variants={item}
                        className="w-full group">
                        {/* rounded-none kiya hai taaki image div ke kone se chipak jaye */}
                        <div className="w-full overflow-hidden">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-1.png"
                                alt="Service"
                                className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>

                        {/* Content Box */}
                        <div className="relative z-10 bg-[#f6f2ee] mx-4 -mt-10 p-8 flex flex-col gap-4 shadow-lg rounded-sm">
                            <FaBoltLightning className="text-xl text-orange-600" />
                            <h3 className="text-md font-bold text-gray-900">Emergency Repair</h3>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-md">
                                Fast 24/7 fixes to restore safety, power, and peace.
                            </p>
                            <p className="text-xs md:text-md font-bold uppercase tracking-wider underline underline-offset-8 decoration-2 text-orange-600 cursor-pointer">
                                Starts From $15
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        variants={item}
                        className="w-full group">
                        <div className="w-full overflow-hidden">
                            <img src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-2.png" alt="Service" className="w-full h-auto block transition-transform duration-500 group-hover:scale-110" />
                        </div>

                        {/* contain-box */}
                        <div className="relative z-10 bg-[#f6f2ee] mx-4 -mt-10 p-8 flex flex-col gap-4 shadow-lg rounded-sm">
                            <FaBoltLightning className="text-xl text-orange-600" />
                            <h3 className="text-md font-bold text-gray-900">Residential</h3>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-md">Safe, reliable home wiring and maintenance service.</p>
                            <p className="text-xs md:text-md font-bold uppercase tracking-wider underline underline-offset-8 decoration-2 text-orange-600 cursor-pointer">
                                Starts From $20
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        variants={item}
                        className="w-full group">
                        <div className="w-full overflow-hidden">
                            <img src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-3.png" alt="Service" className="w-full h-auto block transition-transform duration-500 group-hover:scale-110" />
                        </div>

                        {/* contain-box */}
                        <div className="relative z-10 bg-[#f6f2ee] mx-4 -mt-10 p-8 flex flex-col gap-4 shadow-lg rounded-sm">
                            <FaBoltLightning className="text-xl text-orange-600" />
                            <h3 className="text-md font-bold text-gray-900">Commercial</h3>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-md">Power solutions to keep your business running strong.</p>
                            <p className="text-xs md:text-md font-bold uppercase tracking-wider underline underline-offset-8 decoration-2 text-orange-600 cursor-pointer">
                                Starts From $35
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 4 */}
                    <motion.div
                        variants={item}
                        className="w-full group">
                        <div className="w-full overflow-hidden">
                            <img src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-4.png" alt="Service" className="w-full h-auto block transition-transform duration-500 group-hover:scale-110" />
                        </div>

                        {/* contain-box */}
                        <div className="relative z-10 bg-[#f6f2ee] mx-4 -mt-10 p-8 flex flex-col gap-4 shadow-lg rounded-sm">
                            <FaBoltLightning className="text-xl text-orange-600" />
                            <h3 className="text-md font-bold text-gray-900">LED Installation</h3>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-md" >Bright, efficient lighting upgrades for any space.</p>
                            <p className="text-xs md:text-md font-bold uppercase tracking-wider underline underline-offset-8 decoration-2 text-orange-600 cursor-pointer">
                                Starts From $8
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 5 */}
                    <motion.div
                        variants={item}
                        className="w-full group">
                        <div className="w-full overflow-hidden">
                            <img src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-5.png" alt="Service" className="w-full h-auto block transition-transform duration-500 group-hover:scale-110" />
                        </div>

                        {/* contain-box */}
                        <div className="relative z-10 bg-[#f6f2ee] mx-4 -mt-10 p-8 flex flex-col gap-4 shadow-lg rounded-sm">
                            <FaBoltLightning className="text-xl text-orange-600" />
                            <h3 className="text-md font-bold text-gray-900">Panel Upgrade</h3>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-md">Boost capacity and safety with modern panels.</p>
                            <p className="text-xs md:text-md font-bold uppercase tracking-wider underline underline-offset-8 decoration-2 text-orange-600 cursor-pointer">
                                Starts From $25
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 6 */}
                    <motion.div
                        variants={item}
                        className="w-full group">
                        <div className="w-full overflow-hidden">
                            <img src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-6.png" alt="Service" className="w-full h-auto block transition-transform duration-500 group-hover:scale-110" />
                        </div>

                        {/* contain-box */}
                        <div className="relative z-10 bg-[#f6f2ee] mx-4 -mt-10 p-8 flex flex-col gap-4 shadow-lg rounded-sm">
                            <FaBoltLightning className="text-xl text-orange-600" />
                            <h3 className="text-md font-bold text-gray-900">EV Stations</h3>
                            <p className="text-gray-600 leading-relaxed text-sm md:text-md">Convenient EV charger installs for home or work.</p>
                            <p className="text-xs md:text-md font-bold uppercase tracking-wider underline underline-offset-8 decoration-2 text-orange-600 cursor-pointer">
                                Starts From $40
                            </p>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}

export default Service;
