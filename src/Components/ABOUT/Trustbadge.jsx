import { motion } from "framer-motion";

function TrustBadge() {
    return (
        <div className="relative min-h-screen w-full overflow-hidden">

            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.pexels.com/photos/2157085/pexels-photo-2157085.jpeg"
                    alt="Background"
                    className="h-full w-full object-cover brightness-75"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-white text-center px-4">

                <motion.h4
                    initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.3, delay: 0.2  }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-sm md:text-md font-bold uppercase tracking-wider text-orange-600 mb-4">
                    Trust Badges
                </motion.h4>

                <motion.h1
                    initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.5, delay: 0.2  }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-xl sm:text-4xl md:text-5xl font-bold max-w-3xl mb-6">
                    Certified. Compliant. Trusted.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.6, delay: 0.2  }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-sm sm:text-base md:text-md max-w-2xl mb-6 text-gray-200">
                    We believe that your safety starts with our accountability. That’s why
                    we hold certifications, licenses, and partnerships that prove our
                    commitment to quality.
                </motion.p>

                {/* Badges */}
                <div className="flex flex-col md:flex-row md:gap-50 items-center justify-center gap-3 overflow-visible">
                    <motion.img

                        initial={{ opacity: 0, x: 80, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1, delay: 0.2  }}
                        // viewport={{ once: true, amount: 0.2 }}x
                        src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Certificate-3.svg"
                        alt="Certificate"
                        className="w-20 sm:w-24"
                    />
                    <motion.img
                        initial={{ opacity: 0, y: 200, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1, delay: 0.2  }}
                        // viewport={{ once: true, amount: 0.2 }}x
                        src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Certificate-3.svg"
                        alt="Certificate"
                        className="w-20 sm:w-24"
                    />
                    <motion.img
                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1, delay: 0.2  }}
                        // viewport={{ once: true, amount: 0.2 }}x
                        src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Certificate-3.svg"
                        alt="Certificate"
                        className="w-20 sm:w-24"
                    />
                </div>

            </div>
        </div>
    );
}

export default TrustBadge;
