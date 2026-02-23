import { FaCheckCircle, FaUserTie, FaDollarSign, FaHouseUser } from "react-icons/fa";
import { TiStarburst } from "react-icons/ti";
import { motion } from "framer-motion";

function Whoareyou() {
    const features = [
        { icon: <TiStarburst />, label: "Fully Licensed" },
        { icon: <FaUserTie />, label: "Certified Expert" },
        { icon: <FaDollarSign />, label: "Transparent Pricing" },
        { icon: <FaHouseUser />, label: "100% Satisfaction" },
    ];

    // Parent stagger
    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.25,
                delayChildren: 0.2
            }
        }
    };

    // Fade + Slide Up
    const fadeUp = {
        hidden: { opacity: 0, y: 50 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"

            }
        }
    };

    // Slide From Left
    const slideLeft = {
        hidden: { opacity: 0, x: -80 },
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"

            }
        }
    };

    // Slide From Right
    const slideRight = {
        hidden: { opacity: 0, x: 80 },
        show: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
                
            }
        }
    };


    return (
        <section className="bg-[#F6F2EE] overflow-hidden">
            <div className="max-w-7xl mx-auto py-16 md:py-24 lg:py-32 px-4">

                {/* Main Content Row */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-col lg:flex-row gap-12 items-center"
                >

                    {/* Text Content */}
                    <motion.div variants={slideLeft} className="w-full lg:w-1/2">
                        <span className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block">
                            Who We Are
                        </span>
                        <h2 className="text-xl md:text-5xl lg:text-6xl font-bold text-[#221E1B] leading-tight mb-6">
                            Your Trusted Local Electrical Experts
                        </h2>
                        <p className="text-md text-[#48413B] mb-8 leading-relaxed">
                            With over 15 years of experience serving the greater metro area, Spark Electrical has built a reputation for excellence, safety, and reliability. Our team of certified electricians is committed to delivering high-quality electrical solutions for homes and businesses.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {["Licensed Electrical Contractors", "NECA Member Company", "BBB A+ Rating", "OSHA Safety Trained"].map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeUp}
                                    className="flex items-center gap-3 text-[#48413B] font-medium"
                                >
                                    <FaCheckCircle className="text-[#EB6029]" />
                                    <span>{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Image Section */}
                    <motion.div variants={slideRight} className="w-full lg:w-1/2 flex flex-col sm:flex-row gap-4">
                        <div className="flex flex-col gap-4 w-full sm:w-1/2">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/About-Img-1.png"
                                alt="Electrician at work"
                                className="rounded-sm object-cover h-64"
                            />
                            <div className="bg-[#161412] p-8 rounded-sm">
                                <span className="text-xl text-orange-600 font-bold block mb-4">
                                    15 Years +
                                </span>
                                <div className="flex -space-x-3 mb-4">
                                    {[1, 2, 3].map((i) => (
                                        <img
                                            key={i}
                                            className="w-12 h-12 rounded-full border-2 border-[#161412] object-cover"
                                            src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Pic-1.png"
                                            alt={`Client ${i}`}
                                        />
                                    ))}
                                </div>
                                <p className="text-white text-sm">
                                    We are growing with happy clients
                                </p>
                            </div>
                        </div>

                        <div className="w-full sm:w-1/2">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/About-Img-2.png"
                                alt="Electrical Panel"
                                className="rounded-sm object-cover h-64 md:h-full w-full"
                            />
                        </div>
                    </motion.div>
                </motion.div>

                {/* Divider */}
                <div className="border-b border-gray-300 my-16 md:my-20"></div>

                {/* Features Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeUp}
                            className="flex items-center gap-4 group"
                        >
                            <div className="text-xl p-4 bg-[#EB6029] rounded-full text-white transition-transform duration-300 group-hover:scale-110">
                                {feature.icon}
                            </div>
                            <p className="font-bold text-[#221E1B] text-md">
                                {feature.label}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

export default Whoareyou;
