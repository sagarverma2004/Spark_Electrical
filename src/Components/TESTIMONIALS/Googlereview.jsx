import { FaStar } from "react-icons/fa6";
import { FaGoogle } from "react-icons/fa";
import { motion } from "framer-motion";

function Googlereview() {
    return (
        <>
            <div className="py-12 md:py-30 px-4 overflow-hidden">
                <div className="text-center">
                    <div className="flex flex-col items-center justify-center ">
                        <motion.h1
                            initial={{ opacity: 0, y: -100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className=" text-orange-500 font-bold text-md md:text-xl mb-8">
                            Testimonials
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, x: -100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-2xl md:text-5xl font-bold max-w-175 mx-auto mb-8">
                            Loved Our Work? Share Your Experience.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="max-w-180 mx-auto mb-8 text-sm md:text-md">
                            We’d love to hear from you! Your feedback not only helps us improve but also helps others choose a trusted electrical service provider.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, x: -10, filter: "blur(4px)", scale: 0.5 }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)", scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="flex flex-col md:flex-row gap-5">

                            <button className="px-5 md:px-10 py-2 md:py-4 bg-orange-600 text-white font-bold flex gap-3 items-center justify text-sm md:text-lg-center ">
                                <FaStar />
                                Write Google Review
                            </button>

                            <button className="px-5 md:px-10 py-2 md:py-4 text-black border font-bold flex gap-3 items-center justify-center text-sm md:text-lg ">
                                <FaGoogle />
                                Read More Reviews
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Googlereview
