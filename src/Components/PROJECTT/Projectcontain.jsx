import { FaCheckCircle } from "react-icons/fa";
import { motion, scale } from "framer-motion";



function Projectcontain() {

    const Imgparent = {
        hidden: {},
        show: { transition: { staggerChilden: 0.2, delayChildren: 0.2 } }
    }

    const ImgChild = {
        hidden: { opacity: 0, scale: 0.1 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.5, } }
    }


    const Containparent = {
        hidden: {},
        show: { transition: { staggerChilden: 0.5, delayChildren: 0.5 } }
    }

    const ContainChild = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } }
    }

    return (
        <div className="py-30 max-w-7xl mx-auto px-4 overflow-hidden">
            {/* inline-grid ko grid kiya aur gap-x-10 dala */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* Card 1 */}
                <div className="w-full">
                    <motion.div
                        variants={Imgparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="w-full">
                        <motion.img
                            variants={ImgChild}
                            src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Project-2-1.png" alt="Service" className="w-full object-cover" />
                    </motion.div>

                    <motion.div
                        variants={Containparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="bg-[#F6F2EE] py-12 px-10">
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold  text-orange-500 leading-9">
                            Residental
                        </motion.h1>
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold mb-4">
                            EV Station Install
                        </motion.h1>
                        <motion.p
                            variants={ContainChild}
                            className="text-[#48413B] mb-4">
                            Level 2 EV charging station installation with dedicated 240V circuit and smart monitoring capabilities.
                        </motion.p>
                        <motion.div
                            variants={ContainChild}
                            className="space-y-2 mb-6">
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> 240V dedicated circuit
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Tesla Wall Connector
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> WiFi monitoring
                            </div>
                        </motion.div>

                    </motion.div>
                </div>

                {/* Card 2 */}
                <div className="w-full">
                    <motion.div
                        variants={Imgparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="w-full">
                        <motion.img
                            variants={ImgChild}
                            src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Project-1-1.png" alt="Service" className="w-full object-cover" />
                    </motion.div>

                    <motion.div
                        variants={Containparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="bg-[#F6F2EE] py-12 px-10">
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold  text-orange-500 leading-9">
                            Residental
                        </motion.h1>
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold mb-4">Complete Home Rewiring  </motion.h1>
                        <motion.p
                            variants={ContainChild}
                            className="text-[#48413B] mb-4">
                            Full electrical system upgrade including new panel, updated wiring throughout the house.
                        </motion.p>
                        <motion.div
                            variants={ContainChild}
                            className="space-y-2 mb-6">
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> 200-amp electrical panel
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> GFCI outlets throughout
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> LED recessed lighting
                            </div>
                        </motion.div>

                    </motion.div>
                </div>


                {/* Card 3 */}
                <div className="w-full">
                    <motion.div
                        variants={Imgparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="w-full">
                        <motion.img
                            variants={ImgChild}
                            src="	https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Project-3-1.png" alt="Service" className="w-full object-cover" />
                    </motion.div>

                    <motion.div
                        variants={Containparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="bg-[#F6F2EE] py-12 px-10">
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold  text-orange-500 leading-9">
                            Residental
                        </motion.h1>
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold mb-4">Office LED Upgrade </motion.h1>
                        <motion.p
                            variants={ContainChild}
                            className="text-[#48413B] mb-4">
                            Complete LED lighting retrofit for 3-story office building, reducing energy consumption by 60%.
                        </motion.p>
                        <motion.div
                            variants={ContainChild}
                            className="space-y-2 mb-6">
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Energy-efficient LED fixtures
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Occupancy sensors
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Dimming controls
                            </div>
                        </motion.div>

                    </motion.div>
                </div>


                {/* Card 4 */}
                <div className="w-full">
                    <motion.div
                        variants={Imgparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="w-full">
                        <motion.img
                            variants={ImgChild}
                            src="	https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Project-4-1.png" alt="Service" className="w-full object-cover" />
                    </motion.div>

                    <motion.div
                        variants={Containparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="bg-[#F6F2EE] py-12 px-10">
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold  text-orange-500 leading-9">
                            Residental
                        </motion.h1>
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold mb-4">Emergency Panel Repair</motion.h1>
                        <motion.p
                            variants={ContainChild}
                            className="text-[#48413B] mb-4">
                            Emergency electrical panel replacement after storm damage, restoring power safely and quickly.
                        </motion.p>
                        <motion.div
                            variants={ContainChild}
                            className="space-y-2 mb-6">
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Same-day service
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Code compliant panel
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Safety inspection
                            </div>
                        </motion.div>

                    </motion.div>
                </div>


                {/* Card 5 */}
                <div className="w-full">
                    <motion.div
                        variants={Imgparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="w-full">
                        <motion.img
                            variants={ImgChild}
                            src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Project-5.png" alt="Service" className="w-full object-cover" />
                    </motion.div>

                    <motion.div
                        variants={Containparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="bg-[#F6F2EE] py-12 px-10">
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold  text-orange-500 leading-9">
                            Residental
                        </motion.h1>
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold mb-4">Smart Home Integrationr</motion.h1>
                        <motion.p
                            variants={ContainChild}
                            className="text-[#48413B] mb-4">
                            Comprehensive smart home electrical setup with automated lighting, security, and energy management.
                        </motion.p>
                        <motion.div
                            variants={ContainChild}
                            className="space-y-2 mb-6">
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Smart switches & dimmers

                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Automated lighting scenes
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Energy monitoring
                            </div>
                        </motion.div>

                    </motion.div>
                </div>


                {/* Card 6 */}
                <div className="w-full">
                    <motion.div
                        variants={Imgparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="w-full">
                        <motion.img
                            variants={ImgChild}
                            src="	https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Project-6.png" alt="Service" className="w-full object-cover" />
                    </motion.div>

                    <motion.div
                        variants={Containparent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true, amount: 0.2}}
                        className="bg-[#F6F2EE] py-12 px-10">
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold  text-orange-500 leading-9">
                            Residental
                        </motion.h1>
                        <motion.h1
                            variants={ContainChild}
                            className="text-xl font-bold mb-4">Kitchen Electrical  </motion.h1>
                        <motion.p
                            variants={ContainChild}
                            className="text-[#48413B] mb-4">
                            Commercial kitchen electrical installation with high-capacity circuits for professional equipment.
                        </motion.p>
                        <motion.div
                            variants={ContainChild}
                            className="space-y-2 mb-6">
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> 240V commercial circuits
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Emergency lighting
                            </div>
                            <div className="flex items-center gap-3 text-md">
                                <FaCheckCircle className="text-orange-600" /> Safety Checks
                            </div>
                        </motion.div>

                    </motion.div>
                </div>

            </motion.div>
        </div>
    );
}

export default Projectcontain;
