import { motion } from "framer-motion";

function Customertrust() {
    return (
        <>
            <div className="py-12 md:py-30 px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto ">
                    <div className="flex flex-col gap-15 md:flex-row justify-between">

                        {/* Left-div */}
                        <div className="lg:w-[50%] flex flex-col justify-center text-center md:text-left">
                            <motion.h1
                                initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.5, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="text-sm md:text-xl font-bold  text-orange-600 mb-2 md:mb-8">
                                Customers Trust Us
                            </motion.h1>


                            <motion.p
                                initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="text-xl md:text-5xl font-bold  max-w-165 mx-auto mb-2 md:mb-8">
                                Trusted by Hundreds of Clients
                            </motion.p>


                            <motion.p
                                initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 1, delay: 0.2  }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="max-w-165 mx-auto lg:pr-20 text-sm md:text-md">
                                We’re proud of the relationships we’ve built over the years — not just through the services we provide, but through the way we work. Our clients count on us not just for our technical skill, but for how we show up: honest, responsive, and committed to getting the job done right.
                            </motion.p>
                        </div>

                        {/* Right-div */}
                        <div className="w-full lg:w-[40%] relative flex justify-center ">

                            {/* Main Image */}
                            <motion.img
                                initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Why-Trust-Img.png"
                                alt=""
                                className="w-full max-w-md lg:max-w-full"
                            />

                            {/* Top Right Badge */}
                            <motion.div
                                initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="absolute right-2 sm:right-6 -top-6 bg-[#EB6029] p-4 w-40 sm:w-48 text-center">
                                <p className="text-white font-bold text-md">
                                    500+
                                </p>
                                <p className="text-white font-bold text-sm ">
                                    Verified 5-Star Reviews
                                </p>
                            </motion.div>

                            {/* Bottom Left Badge */}
                            <motion.div
                                initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="absolute left-2 sm:left-6 -bottom-6 bg-[#EB6029] p-4 w-40 sm:w-48 text-center">
                                <p className="text-white font-bold text-md">
                                    2,000+
                                </p>
                                <p className="text-white font-bold text-sm sm:text-base">
                                    Jobs Completed
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Customertrust;
