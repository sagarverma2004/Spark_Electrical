import { motion } from "framer-motion";

function Frontproject() {
    return (
        <>
            <div className="brightness-50 relative overflow-hidden">
                <img src="https://images.pexels.com/photos/9241764/pexels-photo-9241764.jpeg" alt=""
                    className="w-full h-screen object-cover " />
            </div>

            <div className="text-center  absolute flex flex-col items-center justify-center inset-0 px-4">
                <motion.h1
                    initial={{ opacity: 0, y: -100, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2  }}
                    viewport={{ once: true, amount: 0.2 }}
                    className=" text-orange-500 font-bold text-md md:text-xl pb-4">
                    PROJECT
                </motion.h1>


                <motion.p
                    initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2  }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-2xl md:text-5xl font-bold font-serif max-w-175 mx-auto  text-white pb-4">
                    Our Work Speaks for Itself
                </motion.p>


                <motion.p
                    initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2  }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-180 mx-auto text-white text-sm md:text-xl">
                    Every job reflects our commitment to safety, quality, and precision.
                </motion.p>
            </div>
        </>
    )
}

export default Frontproject;
