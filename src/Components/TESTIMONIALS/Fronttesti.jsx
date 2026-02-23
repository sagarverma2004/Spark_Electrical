import { useState } from "react";
import { motion } from "framer-motion";



function Fronttesti() {

    // const [toggle, setToggle] = useState("")
    // const [on , setOn] = useState()


    return (
        <>
            <div className="brightness-50 relative overflow-hidden">
                <img src="https://images.pexels.com/photos/8498536/pexels-photo-8498536.jpeg" alt=""
                    className="w-full h-screen object-cover " />
            </div>

            <div className="text-center absolute flex flex-col items-center justify-center inset-0 px-4">
                <motion.h1
                    initial={{ opacity: 0, y: -100, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                className=" text-orange-500 font-bold text-sm  md:text-xl pb-4">
                    Testimonials
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                className="text-2xl md:text-5xl font-bold font-serif max-w-175 mx-auto  text-white pb-4">
                    Real Stories. Real Satisfaction.
                </motion.p>
                <motion.p
                    initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, amount: 0.2 }}
                className="max-w-180 mx-auto text-white text-sm md:text-md">
                    Hear directly from the people who’ve trusted us with their homes, offices, and emergencies.
                </motion.p>
            </div>

            {/* <button onClick={() => setOn("Fan-on")} className="px-10 py-4 bg-blue-600 text-white font-bold rounded-sm">
                Fan-on
            </button>
            <button onClick={() => setOn("Fan-off")} className="px-10 py-4 bg-blue-600 text-white font-bold rounded-sm">
                Fan-off
            </button>

            {on === "Fan-on" && (
                <div className="p-3 bg-red-400">
                    <h1 className="text-2xl ">
                        FAN-ON
                    </h1>
                </div>
            )}
            {on === "Fan-off" && (
                <div className="p-3 bg-blue-400">
                    <h1 className="text-2xl ">
                        FAN-OFF
                    </h1>
                </div>
            )}


            <button onClick={() => setToggle("satish")} className="px-10 py-4 bg-orange-600 text-white font-bold rounded-sm">
                satish
            </button>

            <button onClick={() => setToggle("sagar")} className="px-10 py-4 bg-orange-400 text-white font-bold rounded-sm">
                sagar
            </button>

            {toggle === "satish" && (
                <div className="p-3 bg-yellow-400">
                    <h1 className="text-2xl ">
                        satish
                    </h1>
                </div>
            )}

            {toggle === "sagar" && (
                <div className="p-3 bg-green-400">
                    <h1 className="text-2xl ">
                        sagar
                    </h1>
                </div>
            )} */}



        </>
    )
}

export default Fronttesti;
