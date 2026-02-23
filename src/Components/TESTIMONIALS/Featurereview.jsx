import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

function Featurereview() {
    return (
        <>
            <div className="py-12 md:py-30 px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto bg-[#F6F2EE]">
                    <div className="p-10 md:p-20 ">
                        <motion.p
                            initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.2 }}
                            // viewport={{ once: true, amount: 0.2 }}
                            className="text-2xl md:text-5xl font-bold mb-5 md:mb-10">
                            Featured Review
                        </motion.p>

                        {/* ⭐ Stars - Only Stars Rotate */}
                        <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                            {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                    whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                    transition={{
                                        duration: 0.8,
                                        delay: delay,
                                        type: "spring",
                                        stiffness: 120
                                    }}
                                    viewport={{ once: true }}
                                >
                                    <FaStar />
                                </motion.div>
                            ))}

                        </div>
                        <motion.p
                            initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="mb-5 md:mb-10 text-sm md:text-md">
                            “Absolutely the best electrical service I’ve ever experienced. We lost power during a heavy rainstorm and called them at midnight. Not only did they pick up immediately, but a licensed electrician was at our doorstep in under 45 minutes. He quickly diagnosed the fault, explained everything clearly, and restored power without cutting corners. The professionalism, speed, and care shown were unmatched. I wouldn’t call anyone else now.”
                        </motion.p>
                        <div className="flex items-center gap-4">
                            <motion.img
                                initial={{ opacity: 0, x: -100, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 1, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}

                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Tom-Etienne.png"
                                alt="Client"
                                className="w-14 h-14 rounded-full object-cover"
                            />
                            <motion.div
                                initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 1, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="text-left">
                                <p className="font-bold text-md leading-tight">
                                    David Thompson
                                </p>
                                <p className="text-sm text-[#48413B]">
                                    Emergency Electrical Repair
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Featurereview;
