import { FaCheckCircle } from "react-icons/fa";
import { BsFillLightningFill } from "react-icons/bs";
import { motion } from "framer-motion";

function Joinus() {

    const cardParent = {
        hidden: {},
        show: { transition: { staggerChildren: 0.3, delayChildren: 0.2 } }
    }

    const cardChild = {
        hidden: { opacity: 0, y: 100, },
        show: { opacity: 1, y: 0,  transition: { duration: 0.5,  } }

    }


    return (
        <>
            <div className="py-12 md:py-30 mx-4 overflow-hidden">
                <div className="max-w-7xl mx-auto ">
                    <div className="pb-15 md:pb-30 ">
                        <div className="text-center flex flex-col items-center justify-center">
                            <motion.h1
                             initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.4, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-sm md:text-xl font-bold text-orange-500 mb-2">
                                Join us
                            </motion.h1>
                            <motion.p
                             initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.4, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="font-bold text-2xl md:text-5xl mb-3">
                                Current Job Openings
                            </motion.p>
                            <motion.p
                             initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.4, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-[#48413B] text-xs md:text-xl">
                                Explore the open positions below and apply directly.
                            </motion.p>

                        </div>
                    </div>
                    <motion.div
                        variants={cardParent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-col md:flex-row gap-5 overflow-hidden">

                        {/* 1 */}
                        <motion.div
                        variants={cardChild}
                        className="w-full md:w-1/3 bg-[#F6F2EE] p-8">
                            <span className="text-md md:text-lg text-orange-600 font-bold uppercase tracking-wide block pb-4">
                                New York, Full-Time
                            </span>
                            <h1 className="text-xl md:text-3xl font-bold  pb-4">
                                Licensed Electrician
                            </h1>
                            <p className="text-sm md:text-md pb-4 text-[#48413B]">
                                We’re looking for experienced electricians to handle residential and commercial jobs, including panel upgrades and repairs.
                            </p>

                            <div className="leading-7">
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B]">
                                    <FaCheckCircle className="text-black" />
                                    Valid license
                                </p>
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B]">
                                    <FaCheckCircle className="text-black" />
                                    2+ years experience
                                </p>
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B] pb-4">
                                    <FaCheckCircle className="text-black" />
                                    Good Communication
                                </p>
                                <button className="px-4 py-1 md:py-3 bg-orange-600 text-white font-bold flex items-center justify-center gap-2 w-fit">
                                    <BsFillLightningFill className="text-white " />
                                    Apply Now
                                </button>
                            </div>
                        </motion.div>

                        {/* 2 */}
                        <motion.div
                        variants={cardChild}
                        className="w-full md:w-1/3 bg-[#F6F2EE] p-8">
                            <span className="text-md md:text-lg text-orange-600 font-bold uppercase tracking-wide block pb-4">
                                New York, Full-Time
                            </span>
                            <h1 className="text-xl md:text-3xl font-bold  pb-4">
                                Electrical Apprentice
                            </h1>
                            <p className="text-sm md:text-md pb-4 text-[#48413B]">
                                Looking to gain hands-on experience while learning the trade? Join our team and grow under experienced professionals.
                            </p>

                            <div className="leading-7">
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B]">
                                    <FaCheckCircle className="text-black" />
                                    Willingness to learn
                                </p>
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B]">
                                    <FaCheckCircle className="text-black" />
                                    Basic Tools
                                </p>
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B] pb-4">
                                    <FaCheckCircle className="text-black" />
                                    Punctuality
                                </p>
                                <button className="px-4 py-1 md:py-3 bg-orange-600 text-white font-bold flex items-center justify-center gap-2 w-fit">
                                    <BsFillLightningFill className="
                                    text-white "/>
                                    Apply Now
                                </button>
                            </div>
                        </motion.div>

                        {/* 3 */}
                        <motion.div
                        variants={cardChild}
                        className="w-full md:w-1/3 bg-[#F6F2EE] p-8">
                            <span className="text-md md:text-lg text-orange-600 font-bold uppercase tracking-wide block pb-4">
                                New York, Full-Time
                            </span>
                            <h1 className="text-xl md:text-3xl font-bold  pb-4">
                                Office Administrator
                            </h1>
                            <p className="text-sm md:text-md pb-4 text-[#48413B]">
                                Help keep our operations running smoothly — manage bookings, dispatches, Accounting and customer service calls.
                            </p>

                            <div className="leading-7">
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B]">
                                    <FaCheckCircle className="text-black" />
                                    Communication skills
                                </p>
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B]">
                                    <FaCheckCircle className="text-black" />
                                    Basic MS Excel knowledge
                                </p>
                                <p className="flex items-center gap-5 text-sm md:text-md text-[#48413B] pb-4">
                                    <FaCheckCircle className="text-black" />
                                    Multitasking
                                </p>
                                <button className="px-4 py-1 md:py-3 bg-orange-600 text-white font-bold flex items-center justify-center gap-2 w-fit">
                                    <BsFillLightningFill className="
                                    text-white "/>
                                    Apply Now
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </>
    )
}

export default Joinus;
