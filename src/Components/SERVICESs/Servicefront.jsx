import { motion } from "framer-motion";

function Servicefront() {
    return (
        <>
            <div className="brightness-50 relative overflow-hidden">
                <img src="https://images.pexels.com/photos/30641386/pexels-photo-30641386.jpeg" alt=""
                    className="w-full h-screen object-cover" />
            </div>

            <div className="text-center absolute flex flex-col items-center justify-center inset-0 px-4">
                <motion.h1
                    initial={{ opacity: 0, y: -100, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className=" text-orange-500 font-bold text-sm md:text-xl pb-4">
                    SERVICES
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-xl md:text-5xl font-bold font-serif max-w-175 mx-auto  text-white pb-4">
                    Powering Homes & Businesses with Confidence
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-180 mx-auto text-white text-sm md:text-md">
                    From everyday repairs to advanced installations — we deliver safe, reliable, and certified electrical solutions.
                </motion.p>
            </div>
        </>
    )
}

export default Servicefront;
