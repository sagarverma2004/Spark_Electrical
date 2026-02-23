import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { TbUserEdit } from "react-icons/tb";

function Servicecontents() {



    return (
        <>
            <div className="py-12 md:py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col gap-8 px-4">

                        {/* 1 */}
                        <div className="flex flex-col md:flex-row w-full">
                            <div className="md:w-1/2 ">
                                <motion.img
                                    initial={{ opacity: 0, scale: 0.5, }}
                                    whileInView={{ opacity: 1, scale: 1, }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-1-1.png" alt=""
                                    className="h-80 md:h-96 w-full object-cover " />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5, }}
                                whileInView={{ opacity: 1, scale: 1, }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className=" bg-[#F6F2EE] py-8 md:py-12 px-10 md:w-1/2 ">


                                <motion.h1
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-md md:text-xl font-bold mb-4">
                                    Emergency Repair
                                </motion.h1>


                                <motion.p
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-4 text-sm md:text-md lg:text-xl leading-relaxed">
                                    Swift 24/7 electrical repair services for outages, sparks, or burning smells at any hour, any day.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 70, }}
                                    whileInView={{ opacity: 1, y: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Fault Fixes
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Quick Response
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600 mb-6" />
                                        Safety Checks
                                    </h1>
                                </motion.div>

                                <motion.button
                                    initial={{ opacity: 0, y: 70, scale: 0.5 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="px-5 md:px-9 py-2 bg-black text-white font-bold">
                                    Book Now
                                </motion.button>
                            </motion.div>
                        </div>

                        {/* 2 */}
                        <div className="flex flex-col md:flex-row ">
                            <div className="md:w-1/2 ">
                                <motion.img
                                    initial={{ opacity: 0, scale: 0.5, }}
                                    whileInView={{ opacity: 1, scale: 1, }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-2-1.png" alt=""
                                    className="h-80 md:h-96 w-full object-cover" />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5, }}
                                whileInView={{ opacity: 1, scale: 1, }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className=" bg-[#F6F2EE] py-8 md:py-12 px-10 md:w-1/2">
                                <motion.h1
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-md md:text-xl font-bold mb-4">
                                    Residential Electrical
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-4 text-sm md:text-md lg:text-xl leading-relaxed">
                                    Expert home electrical work including rewiring, fan installation, and lighting upgrades — done safely and neatly.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 70, }}
                                    whileInView={{ opacity: 1, y: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Home Wiring
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Appliance Setup
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600 mb-6" />
                                        Lighting Fixes
                                    </h1>
                                </motion.div>

                                <motion.button
                                    initial={{ opacity: 0, y: 70, scale: 0.5 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="px-5 md:px-9 py-2 bg-black text-white font-bold">
                                    Book Home Service
                                </motion.button>
                            </motion.div>
                        </div>

                        {/* 3 */}
                        <div className="flex flex-col md:flex-row ">
                            <div className=" md:w-1/2">
                                <motion.img
                                    initial={{ opacity: 0, scale: 0.5, }}
                                    whileInView={{ opacity: 1, scale: 1, }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-3-1.png" alt=""
                                    className="h-80 md:h-96 w-full object-cover" />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5, }}
                                whileInView={{ opacity: 1, scale: 1, }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className=" bg-[#F6F2EE] py-8 md:py-12 px-10 md:w-1/2">
                                <motion.h1
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-md md:text-xl font-bold mb-4">
                                    Commercial Electrical
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-4 text-sm md:text-md lg:text-xl leading-relaxed">
                                    Professional-grade electrical solutions for offices, shops, and warehouses with minimal downtime and full compliance.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 70, }}
                                    whileInView={{ opacity: 1, y: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Office Wiring
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Load Management
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600 mb-6" />
                                        Safety Testing
                                    </h1>
                                </motion.div>

                                <motion.button
                                    initial={{ opacity: 0, y: 70, scale: 0.5 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="px-5 md:px-9 py-2 bg-black text-white font-bold">
                                    Schedule a Visit
                                </motion.button>
                            </motion.div>
                        </div>

                        {/* 4 */}
                        <div className="flex flex-col md:flex-row ">
                            <div className="md:w-1/2">
                                <motion.img
                                    initial={{ opacity: 0, scale: 0.5, }}
                                    whileInView={{ opacity: 1, scale: 1, }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="	https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-4-1.png" alt=""
                                    className="h-80 md:h-96 w-full object-cover" />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5, }}
                                whileInView={{ opacity: 1, scale: 1, }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className=" bg-[#F6F2EE] py-8 md:py-12 px-10 md:w-1/2">
                                <motion.h1
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-md md:text-xl font-bold mb-4">
                                    LED Lighting Installation
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-4 text-sm md:text-md lg:text-xl leading-relaxed">
                                    Energy-efficient LED lighting for interiors, landscapes, and workspaces with modern design and power savings.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 70, }}
                                    whileInView={{ opacity: 1, y: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        LED Setup
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Mood Lighting

                                    </h1>
                                </motion.div>
                                <h1 className="flex gap-3 text-sm md:text-md">
                                    <FaCheckCircle className="text-orange-600 mb-6" />
                                    Energy Saving
                                </h1>

                                <motion.button
                                    initial={{ opacity: 0, y: 70, scale: 0.5 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="px-5 md:px-9 py-2 bg-black text-white font-bold">
                                    Get Lighting Quote
                                </motion.button>
                            </motion.div>
                        </div>

                        {/* 5 */}
                        <div className="flex flex-col md:flex-row ">
                            <div className="md:w-1/2 ">
                                <motion.img
                                    initial={{ opacity: 0, scale: 0.5, }}
                                    whileInView={{ opacity: 1, scale: 1, }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="	https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-5-1.png" alt=""
                                    className="h-80 md:h-96 w-full object-cover" />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5, }}
                                whileInView={{ opacity: 1, scale: 1, }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className=" bg-[#F6F2EE] py-8 md:py-12 px-10 md:w-1/2">
                                <motion.h1
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-md md:text-xl font-bold mb-4">
                                    Electrical Panel Upgrade
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-4 text-sm md:text-md lg:text-xl leading-relaxed">
                                    Upgrade outdated fuse boxes to modern breaker panels that handle more power safely and meet compliance codes.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 70, }}
                                    whileInView={{ opacity: 1, y: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Panel Replacement
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Surge Protection
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600 mb-6" />
                                        Load Balance
                                    </h1>
                                </motion.div>

                                <motion.button
                                    initial={{ opacity: 0, y: 70, scale: 0.5 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="px-5 md:px-9 py-2 bg-black text-white font-bold">
                                    Upgrade My Panel
                                </motion.button>
                            </motion.div>
                        </div>

                        {/* 6 */}
                        <div className="flex flex-col md:flex-row ">
                            <div className="md:w-1/2 ">
                                <motion.img
                                    initial={{ opacity: 0, scale: 0.5, }}
                                    whileInView={{ opacity: 1, scale: 1, }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Service-6-1.png" alt=""
                                    className="h-80 md:h-96 w-full object-cover" />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5, }}
                                whileInView={{ opacity: 1, scale: 1, }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className=" bg-[#F6F2EE] py-8 md:py-12 px-10 md:w-1/2">
                                <motion.h1
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-md md:text-xl font-bold mb-4">
                                    EV Charging Stations
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 70, rotate: -10 }}
                                    whileInView={{ opacity: 1, y: 0, rotate: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-4 text-sm md:text-md lg:text-xl leading-relaxed">
                                    Certified EV charger installation for residential or commercial use, ensuring safety, speed, and smart control.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 70, }}
                                    whileInView={{ opacity: 1, y: 0, }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Charger Mounting
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600" />
                                        Load Setup
                                    </h1>
                                    <h1 className="flex gap-3 text-sm md:text-md">
                                        <FaCheckCircle className="text-orange-600 mb-6" />
                                        Smart Integration
                                    </h1>
                                </motion.div>

                                <motion.button
                                    initial={{ opacity: 0, y: 70, scale: 0.5 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="px-5 md:px-9 py-2 bg-black text-white font-bold">
                                    Install EV Charger
                                </motion.button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Servicecontents;
