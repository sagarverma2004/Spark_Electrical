import { IoMdShareAlt } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";

function Location() {
    return (
        <>
            <div className="py-12 md:py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-10">
                        <motion.h3
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.4, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="uppercase font-bold text-xl md:text-2xl text-orange-500 mb-4">
                            Locate us
                        </motion.h3>
                        <motion.h1
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-3xl md:text-6xl font-semibold text-neutral-800 mb-4">
                            Visit Our Office
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 1, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-sm md:text-lg text-neutral-700">
                            Find us easily on the map or get directions below.
                        </motion.p>
                    </div>

                    {/* Map Section */}
                    <div className="flex flex-col md:flex-row gap-10 ">
                        <motion.div
                            initial={{ opacity: 0, x: -100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                        className="w-full md:w-[70%] h-120 overflow-hidden shadow-xl border">
                            <iframe
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                loading="lazy"
                                allowFullScreen
                                title="Office Location"
                                src={`https://www.google.com/maps?q=Your Office Address Here&output=embed`}
                            ></iframe>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: 0.2  }}
                            viewport={{ once: true, amount: 0.2 }}
                        className="h-auto md:h-120 bg-[#F6F2EE] flex flex-col items-center justify-center gap-5 px-5 w-full md:w-[30%]">
                            <IoMdShareAlt className="text-2xl text-orange-600" />
                            <h1 className="text-xl font-bold">
                                Greater Metro Area
                            </h1>
                            <p className="text-neutral-700 max-w-60 mx-auto text-center">
                                45 Main Street, Suite 200 Dallas, TX 75201
                            </p>
                            <div className="border-b border-neutral-500 my-4 w-full"></div>
                            <h2 className="font-bold ">
                                Follow us
                            </h2>
                            <div className="flex items-center justify-center gap-2 text-2xl ">
                                <FaFacebook /><FaInstagram /><FaYoutube /><FaTwitter />
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Location;
