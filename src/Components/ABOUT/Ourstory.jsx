import { motion } from "framer-motion";

function Ourstory() {
    return (
        <>
            <div className="py-25 px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-15">
                        <div className="md:w-[50%]">
                            <motion.img
                                initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.7, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                                src="https://images.pexels.com/photos/13820148/pexels-photo-13820148.jpeg"
                                className="" />
                        </div>
                        <div className="md:w-[50%] ">
                            <motion.h1
                                initial={{ opacity: 0, y: -50, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.6, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="text-orange-500 font-bold text-sm md:text-md  pb-2 md:pb-5">
                                Our Story
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, x: 50, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.6, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="text-xl md:text-5xl font-bold font-serif  pb-2 md:pb-5">
                                Our Journey is Built on Trust.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.5, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="text-xs md:text-md pb-5 text-[#48413B]">
                                Founded by certified electricians with a passion for precision, Spark Electrical began with one goal: to make reliable electrical services accessible, honest, and fast. What started as a small operation has grown into a full-scale service team trusted by hundreds of homeowners and businesses across the region.

                            </motion.p>

                            <motion.img
                                initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.7, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                                src="https://images.pexels.com/photos/17843269/pexels-photo-17843269.jpeg" alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Ourstory;
