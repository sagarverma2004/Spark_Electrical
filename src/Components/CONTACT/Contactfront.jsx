import { motion } from "framer-motion";

function Contactfront() {
    return (
        <>
            <div className="brightness-50 relative overflow-hidden">
                <img src="https://images.pexels.com/photos/9241771/pexels-photo-9241771.jpeg" alt=""
                    className="w-full h-screen object-cover" />
            </div>

            <div className="text-center absolute flex flex-col items-center justify-center inset-0 px-4">
                <motion.h1
                    initial={{ opacity: 0, y: -100, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                       viewport={{ once: true, amount: 0.2 }}
                    className=" text-orange-500 font-bold text-md md:text-xl mb-8 uppercase">
                    Contact us
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-xl md:text-5xl font-bold font-serif max-w-175 mx-auto  text-white mb-8">
                    Need an Electrician? Let’s Get Connected.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-180 mx-auto text-white text-sm md:text-md">
                    Reach out for quotes, emergencies, or any electrical concern. Our team is ready to assist you — fast.
                </motion.p>
            </div>
        </>
    )
}

export default Contactfront;
