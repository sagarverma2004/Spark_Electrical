import { motion } from "framer-motion";


function Getstarted() {
      return (
            <>
                  <div className="bg-[#F6F2EE] py-12 md:py-20 px-4 overflow-x-hidden">
                        <div className="text-center">
                              <motion.p
                                    initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.5, delay: 0.2  }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="font-bold text-orange-600 pb-4 md:pb-7 text-sm md:text-md md:text-xl">
                                    Ready to get started?
                              </motion.p>
                              <motion.p
                                    initial={{ opacity: 0, x: -200, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.5, delay: 0.2  }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-xl md:text-5xl text-[#221E1B] max-w-175 mx-auto font-bold pb-4 md:pb-9">
                                    Get Your Free Electrical Quote Today
                              </motion.p>
                              <motion.p
                                    initial={{ opacity: 0, x: 200, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.5, delay: 0.2  }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="max-w-140 mx-auto text-sm md:text-md ">
                                    Contact us for a free consultation and quote. We're here to help with all your electrical needs.
                              </motion.p>

                        </div>
                  </div>
            </>
      )
}

export default Getstarted;
