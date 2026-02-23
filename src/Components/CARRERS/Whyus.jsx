import { FaHandPeace } from "react-icons/fa";
import { FaTools } from "react-icons/fa";
import { IoMdContacts } from "react-icons/io";
import { FaDollarSign } from "react-icons/fa";
import { delay, motion } from "framer-motion";


function Whyus() {

    const cardParent = {
        hidden: {},
        show: { transition: { staggerChildren: 0.3, delayChildren: 0.2 } }
    }

    const cardChild = {
        hidden: { opacity: 0, y: -100, scale: 0.2, rotate: 360 },
        show: { opacity: 1, y: 0, scale: 1, rotate: 0, transition: { duration: 0.5, ease: 'anticipate' } }

    }

    const cardsTitleParent = {
        hidden: {},
        show: { transition: { staggerChildren: 0.3, delayChildren: 0.2 } }
    }

    const cardsTitleChild = {
        hidden: { opacity: 0, y: 100 },
        show: { opacity: 1, y: 0, transition: { duration: 1, } }
    }

    return (
        <>
            <div className="py-12 md:py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto ">
                    <div className="flex flex-col md:flex-row gap-20 mx-4">

                        {/* left */}
                        <div className=" text-black text-center md:w-[50%]">
                            <motion.h1
                                initial={{ opacity: 0, x: -150, filter: "blur[4px]" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur[0px]" }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{once: true, amount: 0.2}}

                                className=" text-orange-500 font-bold text-md md:text-xl mb-5 md:mb-10">
                                Why US
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, x: -150, filter: "blur[4px]" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur[0px]" }}
                                transition={{ duration: 1, delay: 0.2 }}
                                viewport={{once: true, amount: 0.2}}
                                className="text-2xl md:text-5xl font-bold font-serif mb-5 md:mb-10">
                                Why Work With Spark Electricals?
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, x: -150, filter: "blur[4px]" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur[0px]" }}
                                transition={{ duration: 1.5, delay: 0.2 }}
                                viewport={{once: true, amount: 0.2}}
                                className="text-sm md:text-xl">
                                We believe our people are our greatest asset. When you join Spark Electricals, you’re not just taking a job — you’re stepping into a career with purpose, pride, and long-term potential.
                            </motion.p>
                        </div>

                        {/* Right */}
                        <motion.div
                            // parent-card
                            variants={cardParent}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="inline-grid grid-cols-1 md:grid-cols-2  gap-5 md:w-[50%]">

                            {/* 1 */}
                            <motion.div
                                // child-card
                                variants={cardChild}
                                className="p-5 bg-[#F6F2EE]  w-full">

                                <motion.div
                                    //parent-title
                                    variants={cardsTitleParent}
                                >
                                    <motion.div
                                        // child-title
                                        variants={cardsTitleChild}
                                        className="flex flex-col justify-center items-center text-center gap-3"
                                    >
                                        <FaHandPeace className="p-3 bg-orange-600 text-4xl md:text-5xl text-white rounded-full " />
                                        <h1 className="text-md md:text-xl font-bold">
                                            Steady Workload
                                        </h1>
                                        <p className="text-[#48413B] text-sm md:text-md">
                                            We’re always booked — no bench time, no guesswork.
                                        </p>
                                    </motion.div>
                                </motion.div>
                            </motion.div>

                            {/* 2 */}
                            <motion.div
                                // child-card
                                variants={cardChild}
                                className="p-5 bg-[#F6F2EE] flex flex-col justify-center items-center text-center gap-3">

                                <motion.div
                                    //parent-title
                                    variants={cardsTitleParent}
                                >
                                    <motion.div
                                        // child-title
                                        variants={cardsTitleChild}
                                        className="p-5 bg-[#F6F2EE] flex flex-col justify-center items-center text-center gap-3"
                                    >
                                        <FaTools className="p-3 bg-orange-600 text-4xl md:text-5xl text-white rounded-full " />
                                        <h1 className="text-md md:text-xl font-bold">
                                            Tools & Training
                                        </h1>
                                        <p className="text-[#48413B] text-sm md:text-md">
                                            We invest in certifications, and safety training.
                                        </p>
                                    </motion.div>
                                </motion.div>
                            </motion.div>

                            {/* 3 */}
                            <motion.div
                                // child-card
                                variants={cardChild}
                                className="p-5 bg-[#F6F2EE] flex flex-col justify-center items-center text-center gap-3">

                                <motion.div
                                    //parent-title
                                    variants={cardsTitleParent}
                                >
                                    <motion.div
                                        // child-title
                                        variants={cardsTitleChild}
                                        className="p-5 bg-[#F6F2EE] flex flex-col justify-center items-center text-center gap-3"
                                    >
                                        <IoMdContacts className="p-3 bg-orange-600 text-4xl md:text-5xl text-white rounded-full " />
                                        <h1 className="text-md md:text-xl font-bold">
                                            Supportive Team
                                        </h1>
                                        <p className="text-[#48413B] text-sm md:text-md">
                                            Our crew works like a family — respectful & helpful.
                                        </p>
                                    </motion.div>
                                </motion.div>
                            </motion.div>

                            {/* 4 */}
                            <motion.div
                                // child-card
                                variants={cardChild}
                                className="p-5 bg-[#F6F2EE] flex flex-col justify-center items-center text-center gap-3">

                                <motion.div
                                    //parent-title
                                    variants={cardsTitleParent}
                                >
                                    <motion.div
                                        // child-title
                                        variants={cardsTitleChild}
                                        className="p-5 bg-[#F6F2EE] flex flex-col justify-center items-center text-center gap-3"
                                    >
                                        <FaDollarSign className="p-3 bg-orange-600 text-4xl md:text-5xl text-white rounded-full " />
                                        <h1 className="text-md md:text-xl font-bold">
                                            Competitive Pay
                                        </h1>
                                        <p className="text-[#48413B] text-sm md:text-md">
                                            We pay what you’re worth — and then some.
                                        </p>
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Whyus
