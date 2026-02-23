import { FaCloudDownloadAlt } from "react-icons/fa";
import { motion } from "framer-motion";


function Teamfun() {
    return (
        <>
            <div className=" py-8 md:py-20 bg-[#161412] overflow-hidden"> {/* py-30 standard tailwind mein nahi hota, py-20 ya 32 use karein */}
                <div className="max-w-7xl mx-auto ">

                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.5, }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-center md:py-10">
                        <p className="text-2xl md:text-6xl font-bold text-white py-10">
                            Team. Fun. Family.
                        </p>
                    </motion.div>

                    {/* Gap-10 ko adjust kiya aur flex-1 lagaya taaki dono side barabar width lein */}
                    <div className="flex flex-col md:flex-row gap-5 mx-4">
                        <div className="flex-1">
                            <motion.img
                                initial={{ opacity: 0, x: -100, scale: 0.5, filter: "blur[6px]",  }}
                                whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur[0px]",  }}
                                transition={{ duration: 0.3, delay: 0.4 }}
                                viewport={{ once: true, amount: 0.2 }}
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Team-Img-1.png"
                                alt="Team 1"
                                className="w-full object-cover"
                            />
                        </div>

                        <div className="flex-1 flex flex-col gap-5">
                            <div className="w-full">
                                <motion.img
                                    initial={{ opacity: 0, x: -100, scale: 0.5, filter: "blur[6px]" }}
                                    whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur[0px]" }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Team-Img-2.png"
                                    alt="Team 2"
                                    className="w-full object-cover"
                                />
                            </div>
                            <div

                                className="flex gap-5 ">
                                <motion.img
                                    initial={{ opacity: 0, x: 100, scale: 0.5, filter: "blur[6px]", }}
                                    whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur[0px]",  }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Team-Img-4.png"
                                    alt="Team 4"
                                    className="w-1/2 object-cover md:w-full overflow-hidden"
                                />
                                <motion.img
                                    initial={{ opacity: 0, x: -100, scale: 0.5, filter: "blur[6px]",  }}
                                    whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur[0px]", }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Team-Img-3.png"
                                    alt="Team 3"
                                    className="w-1/2 object-cover md:w-full overflow-hidden"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center py-20">
                        <motion.button
                            initial={{ opacity: 0, y: 100, filter: "blur(4px)", }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="px-5 md:px-15 py-2 md:py-4 bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2">
                            <FaCloudDownloadAlt />
                            See Open Positions
                        </motion.button>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Teamfun;
