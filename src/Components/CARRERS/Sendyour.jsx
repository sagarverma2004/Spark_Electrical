import { BsFillLightningFill } from "react-icons/bs";
import { motion } from "framer-motion";

function Sendyour() {
    return (
        <>
            <div className="bg-[#F6F2EE] py-12 md:py-30 overflow-hidden">
                <div className="text-center flex flex-col items-center justify-center mx-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-sm md:text-xl font-bold mb-5 md:mb-5 text-orange-500">
                        Send Your CV Today
                    </motion.h1>
                    <motion.p c
                        initial={{ opacity: 0, x: -100, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className=" mb-5 md:mb-5 font-bold text-2xl md:text-5xl max-w-165 mx-auto">
                        Don’t See Your Position listed?
                    </motion.p>
                    <motion.p c
                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-[#48413B] mb-5 md:mb-20 text-sm md:text-xl">
                        We’re always on the lookout for great people, We’ll get in touch if there’s a match!
                    </motion.p>
                    <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 100, filter: "blur(4px)", }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", }}
                        transition={{ type: "spring", stiffness: 300 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="px-5 md:px-15 py-2 md:py-4 bg-black text-white font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2 rounded-lg"
                    >
                        <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                        >
                            <BsFillLightningFill />
                        </motion.div>

                        Send Your Resume
                    </motion.button>
                </div>
            </div>
        </>
    )
}

export default Sendyour;
