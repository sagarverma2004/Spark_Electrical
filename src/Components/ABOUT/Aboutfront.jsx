
// import { useState } from "react";
import { motion } from "framer-motion";

function Aboutfront() {

    // const [toggle , setToggle] = useState()
    return (
        <>
            <div className="brightness-50 relative overflow-hidden">
                <img src="https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg" alt=""
                    className="w-full h-screen object-cover" />
            </div>

            <div className="text-center absolute flex flex-col items-center justify-center inset-0 px-4">
                <motion.h1
                    initial={{ opacity: 0, y: -100, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className=" text-orange-500 font-bold text-md md:text-xl pb-4">
                    ABOUT
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-xl md:text-5xl font-bold font-serif max-w-175 mx-auto  text-white pb-4">
                    Powering Homes & Businesses with Purpose
                </motion.p>
                <motion.p
                    initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-180 mx-auto text-white text-xs md:text-md">
                    We’re more than just electricians — we’re your trusted partners in safety, reliability, and peace of mind.
                </motion.p>
            </div>

            {/* <div className="text-center my-10">
                <button className="px-40 py-5 rounded-full border-none text-xl font-bold text-white shadow-2xl transition-all hover:scale-105 bg-linear-to-r from-red-600 via-rose-600 to-pink-800 ">
                    Luxury Red
                </button>
            </div> */}

            {/* <div className="flex gap-20 py-30">
                <button onClick={() => setToggle("Boy")} className="py-2 px-5 text-blue-500 border rounded-2xl">
                    Boy-Image
                </button>

                <button onClick={() => setToggle("Girl")} className="py-2 px-5 text-pink-500 border rounded-2xl">
                    Girl-Image
                </button>

            </div>
            {toggle === "Girl" && (

                <div>
                    <img src="https://images.pexels.com/photos/34475572/pexels-photo-34475572.jpeg" alt=""
                        className="size-32 object-cover" />
                </div>
            )}

            {toggle === "Boy" && (

                <div>
                    <img src="https://images.pexels.com/photos/23915302/pexels-photo-23915302.jpeg" alt=""
                        className="size-32 object-cover" />
                </div>
            )} */}

        </>
    )
}

export default Aboutfront;
