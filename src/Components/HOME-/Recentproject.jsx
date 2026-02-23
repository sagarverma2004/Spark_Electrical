import { motion, } from "framer-motion";

function Recentproject() {

    // stagger-parent
    const container = {
        hidden: {},
        show: { transition: { staggerChildren: 0.3 } }
    };

    // stagger-child
    const cardsItems = {
        hidden: { opacity: 0, x: 50 },
        show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
    };

    return (
        <>
            <div className="py-15 md:py-30 px-4 overflow-hidden">
                <div className=" max-w-7xl mx-auto ">
                    <div className="text-center">
                        <motion.span
                            initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.3, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.5 }}
                            className="block font-bold uppercase tracking-wider text-orange-600 mb-2 md:mb-8 text-sm md:text-md ">
                            Our Work
                        </motion.span>
                        <motion.p
                            initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.5 }}
                            className="font-bold text-2xl md:text-5xl pb-8 text-[#221E1B]">
                            Our Recent Projects
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 1, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.5 }}
                            className="text-sm md:text-md max-w-170 mx-auto text-[#48413B]">
                            Take a look at some of our recent electrical projects. From emergency repairs to complete installations.
                        </motion.p>
                    </div>
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.5 }}

                        className="inline-grid grid-cols-1 md:grid-cols-2 gap-5 mt-12 md:mt-25">

                        {/* img-1 */}
                        <motion.div
                            variants={cardsItems}
                            className="relative inline-block overflow-hidden text-center">

                            <img
                                src="https://images.pexels.com/photos/17842843/pexels-photo-17842843.jpeg"
                                alt="Home Rewiring"
                                loading="lazy"
                                className="w-full h-auto block"
                            />

                            <motion.div
                                // initial={{ opacity: 0, x: 50 }}
                                // whileInView={{ opacity: 1, x: 0 }}
                                // transition={{ duration: 1, delay: 0.2 }}
                                // viewport={{ once: true, amount: 0.5 }}
                                className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/70 to-transparent">
                                <p className="text-md font-bold text-white">
                                    Resident
                                </p>
                                <p className="text-md font-bold text-white">
                                    Complete Home Rewiring
                                </p>
                            </motion.div>
                        </motion.div>

                        {/* img-2 */}
                        <motion.div
                            variants={cardsItems}
                            className="relative inline-block overflow-hidden text-center">

                            <img
                                src="https://images.pexels.com/photos/7286026/pexels-photo-7286026.jpeg"
                                alt="Home Rewiring"
                                loading="lazy"
                                className="w-full h-auto block"
                            />


                            <motion.div
                                // initial={{ opacity: 0, x: 50 }}
                                // whileInView={{ opacity: 1, x: 0 }}
                                // transition={{ duration: 1, delay: 0.2  }}
                                // viewport={{ once: true, amount: 0.5 }}
                                className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/70 to-transparent">
                                <p className="text-md font-bold text-white">
                                    Emergency
                                </p>
                                <p className="text-md font-bold text-white">
                                    Emergency Panel Repair
                                </p>
                            </motion.div>
                        </motion.div>

                        {/* img-3 */}
                        <motion.div
                            variants={cardsItems}
                            className="relative inline-block overflow-hidden text-center">

                            <img
                                src="https://images.pexels.com/photos/7286025/pexels-photo-7286025.jpeg"
                                alt="Home Rewiring"
                                loading="lazy"
                                className="w-full h-auto block"
                            />


                            <motion.div
                                // initial={{ opacity: 0, x: 50 }}
                                // whileInView={{ opacity: 1, x: 0 }}
                                // transition={{ duration: 1, delay: 0.2  }}
                                // viewport={{ once: true, amount: 0.5 }}
                                className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/70 to-transparent">
                                <p className="text-md font-bold text-white">
                                    Commercial
                                </p>
                                <p className="text-md font-bold text-white">
                                    Restaurant Kitchen Electrical
                                </p>
                            </motion.div>
                        </motion.div>

                        {/* img-4 */}
                        <motion.div
                            variants={cardsItems}
                            className="relative inline-block overflow-hidden text-center">

                            <img
                                src="https://images.pexels.com/photos/9242887/pexels-photo-9242887.jpeg"
                                alt="Home Rewiring"
                                loading="lazy"
                                className="w-full h-auto block"
                            />


                            <motion.div
                                // initial={{ opacity: 0, x: 50 }}
                                // whileInView={{ opacity: 1, x: 0 }}
                                // transition={{ duration: 1, delay: 0.2  }}
                                // viewport={{ once: true, amount: 0.5 }}
                                className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/70 to-transparent">
                                <p className="text-md font-bold text-white">
                                    Residential
                                </p>
                                <p className="text-md font-bold text-white">
                                    EV Station Install
                                </p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </>
    )
}

export default Recentproject;
