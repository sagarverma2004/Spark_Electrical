import { BiSolidTimeFive } from "react-icons/bi";
import { FaShippingFast } from "react-icons/fa";
import { FaCalendarPlus } from "react-icons/fa";
import { BsFillLightningFill } from "react-icons/bs";
import { motion } from "framer-motion";


function Emergency() {
    return (
        <>
            <div className="bg-[#161412] py-30 px-4 overflow-x-hidden">
                <div className="max-w-7xl mx-auto ">
                    <div className="text-center">
                        <motion.span
                            initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }} className="block font-bold uppercase tracking-wider text-orange-600 text-sm md:text-xl pb-4 md:pb-9 ">
                            EMERGENCY SERVICE
                        </motion.span>
                        <motion.p
                            initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }} className="font-bold text-xl md:text-5xl pb-4 md:pb-9 text-white  max-w-150 mx-auto ">
                            Electrical Emergency? We're Here 24/7
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-sm md:text-md max-w-170 mx-auto text-white">
                            Power outages, sparking outlets, electrical fires, or any other electrical emergency? Our licensed electricians are standing by to help you right now.
                        </motion.p>
                    </div>


                    <div className="flex flex-col md:flex-row gap-5 justify-between py-20 text-white">
                        {/* 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.3, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }} className="flex flex-col items-center gap-1">
                            <BiSolidTimeFive className="text-5xl md:text-6xl p-3 bg-[#48413B] rounded-full text-orange-500" />
                            <h1 className="text-md md:text-xl font-bold">
                                24/7 Availability
                            </h1>
                            <p className="text-sm md:text-md text-center">
                                Available every day, every hour of the year
                            </p>
                        </motion.div>

                        {/* 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }} className="flex flex-col items-center gap-1">
                            <FaShippingFast className="text-5xl md:text-6xl p-3 bg-[#48413B] rounded-full text-orange-500" />
                            <h1 className="text-xl font-bold">
                                Rapid Response
                            </h1>
                            <p className="text-sm md:text-md text-center">
                                On-site within 60 minutes or less
                            </p>
                        </motion.div>

                        {/* 3 */}
                        <motion.div
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 1, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }} className="flex flex-col items-center gap-1">
                            <FaCalendarPlus className="text-5xl md:text-6xl p-3 bg-[#48413B] rounded-full text-orange-500" />
                            <h1 className="text-xl font-bold">
                                Safety First
                            </h1>
                            <p className="text-sm md:text-md text-center">
                                Licensed & insured emergency technicians
                            </p>
                        </motion.div>

                    </div>

                    <div className="max-w-7xl mx-auto py-15 bg-[#48413B] text-center px-2">
                        <motion.p
                            initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }} className="text-md md:text-xl font-bold text-white pb-6">
                            Emergency Hotline. Call Now.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true }}
                            className="font-bold text-xl md:text-6xl text-orange-600 pb-6">
                            (555) 123-4567
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }} className="text-white text-center">
                            Don't wait - electrical emergencies can be dangerous. Call us immediately!
                        </motion.p>
                    </div>

                    <motion.div
                        whileTap={{ scale: 0.8 }}
                        initial={{ opacity: 0, y: 60, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.9, delay: 0.2  }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex items-center justify-center py-15">
                        <button className="px-10 py-3 bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2 w-fit ">

                            <motion.span
                                whileHover={{ x: 5 }}
                                transition={{ type: 'tween', stiffness: 400, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <BsFillLightningFill className="text-white text-xl" />
                            </motion.span>

                            Get My Free Quote
                        </button>
                    </motion.div>
                </div>
            </div>
        </>
    )
}

export default Emergency
