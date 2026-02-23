import { BsFillLightningFill } from "react-icons/bs";
import { motion } from "framer-motion";

function Readytoget() {
    
    return (
        <>
            <div className="bg-[#F6F2EE] py-12 md:py-30 overflow-hidden">
                <div className="text-center flex flex-col items-center justify-center mx-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 100, filter: "blur(4px)",  scale: 0.5 }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2  }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-md md:text-xl font-bold mb-5 md:mb-6 text-orange-500">
                        Ready to get started?
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, x: 100, filter: "blur(4px)", }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)", }}
                        transition={{ duration: 0.8, delay: 0.2  }}
                        viewport={{ once: true, amount: 0.2 }}
                        className=" mb-5 md:mb-6 font-bold text-2xl md:text-5xl max-w-165 mx-auto">
                        Get Your Free Electrical Quote Today
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, x: -100, filter: "blur(4px)", }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)", }}
                        transition={{ duration: 0.8, delay: 0.2  }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-[#48413B] mb-5 md:mb-20 text-sm md:text-lg">
                        Contact us for a free consultation and quote. We're here to help with all your electrical needs.
                    </motion.p>
                    <motion.button
                        initial={{ opacity: 0, y: 100, filter: "blur(4px)", }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", }}
                        transition={{ duration: 0.8, delay: 0.2  }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="px-5 md:px-15 py-2 md:py-4 bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2">
                        <BsFillLightningFill />
                        Get My Free Quotes
                    </motion.button>
                </div>
            </div>
        </>
    )
}

export default Readytoget;
