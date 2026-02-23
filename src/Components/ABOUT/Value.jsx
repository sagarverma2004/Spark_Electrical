import { FaCommentDots } from "react-icons/fa";
import { motion } from "framer-motion";

function Value() {

    const container = {
        hidden: {},
        show: { transition: { staggerChildren: 0.2, delayChildren: 0.2 } }
    }

    const cards = {
        hidden: { opacity: 0, y: 50 },
        show: {
            opacity: 1, y: 0, transition: { type: "tween", stiffness: 120, damping: 12  },

        }
    };

    return (
        <>
            <div className="py-12 md:py-20 bg-[#F6F2EE] px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto text-">
                    <div className="text-center md:py-20 mb-8">
                        <motion.h1
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.4, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-sm md:text-xl text-orange-600 font-bold uppercase tracking-wide pb-5">
                            VALUES
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.7, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-xl md:text-5xl font-bold font-serif max-w-175 mx-auto pb-5">
                            Exceptional Service. Powered by Expertise.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.9, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="max-w-165 mx-auto text-sm md:text-md">
                            At Spark Electricals, we do more than just fix wires — we bring safety, reliability, and peace of mind to every home and business we serve.
                        </motion.p>
                    </div>
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="inline-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-5">

                        {/* 1 */}
                        <motion.div
                            variants={cards}
                            whileHover={{
                                y: -10,
                                scale: 1.03,
                                boxShadow: "0px 20px 40px rgba(0,0,0,0.08)"
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="p-8 bg-white  flex flex-col justify-center items-center text-center gap-5">
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.15 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="p-3 bg-orange-600 text-4xl md:text-6xl text-white rounded-full"
                            >
                                <FaCommentDots />
                            </motion.div>
                            <h1 className="text-xl md:text-xl font-bold font-serif">
                                Integrity First
                            </h1>
                            <p className="text-[#48413B] text-sm md:text-md">
                                We communicate openly, quote fairly, and keep our promises — every single time.
                            </p>
                        </motion.div>

                        {/* 2 */}
                        <motion.div
                            variants={cards}
                            whileHover={{
                                y: -10,
                                scale: 1.03,
                                boxShadow: "0px 20px 40px rgba(0,0,0,0.08)"
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="p-8 bg-white  flex flex-col justify-center items-center text-center gap-5">
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.15 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="p-3 bg-orange-600 text-4xl md:text-6xl text-white rounded-full"
                            >
                                <FaCommentDots />
                            </motion.div>
                            <h1 className="text-xl md:text-xl font-bold font-serif">
                                Safety Always
                            </h1>
                            <p className="text-[#48413B] text-sm md:text-md">
                                Your safety is our top priority. We follow all regulations and safety standards strictly.
                            </p>
                        </motion.div>

                        {/* 3 */}
                        <motion.div
                            variants={cards}
                            whileHover={{
                                y: -10,
                                scale: 1.03,
                                boxShadow: "0px 20px 40px rgba(0,0,0,0.08)"
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="p-8 bg-white  flex flex-col justify-center items-center text-center gap-5">
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.15 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="p-3 bg-orange-600 text-4xl md:text-6xl text-white rounded-full"
                            >
                                <FaCommentDots />
                            </motion.div>

                            <h1 className="text-xl md:text-xl font-bold font-serif">
                                Innovation Driven
                            </h1>
                            <p className="text-[#48413B] text-sm md:text-md">
                                We stay current with modern technologies like EV charging and smart homes.
                            </p>
                        </motion.div>

                        {/* 4 */}
                        <motion.div
                            variants={cards}
                            whileHover={{
                                y: -10,
                                scale: 1.03,
                                boxShadow: "0px 20px 40px rgba(0,0,0,0.08)"
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="p-8 bg-white flex flex-col justify-center items-center text-center gap-5  cursor-pointer"
                        >

                            {/* Animated Icon */}
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.15 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="p-3 bg-orange-600 text-4xl md:text-6xl text-white rounded-full"
                            >
                                <FaCommentDots />
                            </motion.div>

                            <h1 className="text-xl font-bold font-serif">
                                Client First
                            </h1>

                            <p className="text-[#48413B] text-sm md:text-md">
                                We listen, adapt, and tailor every solution to your specific needs & Requirements.
                            </p>

                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </>
    )
}

export default Value;
