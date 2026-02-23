import { motion } from "framer-motion";

function Cardtitle() {

    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2,
            },
        },
    };

    const cardVariant = {
        hidden: {
            opacity: 0,
            y: 50,
            scale: 0.95,
        },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    const titlechild = {
        hidden: {
            opacity: 0,
            y: 100,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7
            }
        }
    }

    return (
        <div className="py-24 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >

                    {/* CARD 1 */}
                    <motion.div variants={cardVariant} className="flex flex-col group">
                        <div className="overflow-hidden">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Blog-Img-5.png"
                                alt=""
                                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <motion.div
                            variants={titlechild}
                            className="bg-white shadow p-8">
                            <p className="text-md md:text-2xl font-bold mb-6">
                                Top Safety Tips for Your Daily Usage
                            </p>
                            <p className="text-xs font-bold text-orange-400 mb-6">
                                August 18, 2025 • 1 minute of reading
                            </p>
                            <p className="text-xs md:text-sm">
                                Avoid hazards by following safety tips. Protect devices,
                                reduce risks, and keep your family and property secure.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* CARD 2 */}
                    <motion.div variants={cardVariant} className="flex flex-col group">
                        <div className="overflow-hidden">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Blog-Img-4.png"
                                alt=""
                                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <motion.div
                            variants={titlechild}
                            className="bg-white shadow p-8">
                            <p className="text-md md:text-2xl font-bold mb-6">
                                EV Charger Installation Made Easy
                            </p>
                            <p className="text-xs font-bold text-orange-400 mb-6">
                                August 18, 2025 • 1 minute of reading
                            </p>
                            <p className="text-xs md:text-sm">
                                EV charging at home is simple. Spark installs safe, fast,
                                and certified chargers designed to fit your lifestyle.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* CARD 3 */}
                    <motion.div variants={cardVariant} className="flex flex-col group">
                        <div className="overflow-hidden">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Blog-Img-3.png"
                                alt=""
                                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <motion.div
                            variants={titlechild}
                            className="bg-white shadow p-8">
                            <p className="text-md md:text-2xl font-bold mb-6">
                                Benefits of Upgrading Electrical Panels
                            </p>
                            <p className="text-xs font-bold text-orange-400 mb-6">
                                August 18, 2025 • 1 minute of reading
                            </p>
                            <p className="text-xs md:text-sm">
                                Old panels limit safety. Upgrades boost efficiency,
                                prevent overloads, and prepare your property for future needs.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* CARD 4 */}
                    <motion.div variants={cardVariant} className="flex flex-col group">
                        <div className="overflow-hidden">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Blog-Img-2.png"
                                alt=""
                                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <motion.div
                            variants={titlechild}
                            className="bg-white shadow p-8">
                            <p className="text-md md:text-2xl font-bold mb-6">
                                LED Lighting: Bright, Safe, and Efficient
                            </p>
                            <p className="text-xs font-bold text-orange-400 mb-6">
                                August 18, 2025 • 1 minute of reading
                            </p>
                            <p className="text-xs md:text-sm">
                                LEDs reduce costs, improve safety, and brighten spaces.
                                Switching today is the smart solution.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* CARD 5 */}
                    <motion.div variants={cardVariant} className="flex flex-col group">
                        <div className="overflow-hidden">
                            <img
                                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Blog-Img-1.png"
                                alt=""
                                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <motion.div
                            variants={titlechild}
                            className="bg-white shadow p-8">
                            <p className="text-md md:text-2xl font-bold mb-6">
                                Smart Ways to Save Energy at Your Home
                            </p>
                            <p className="text-xs font-bold text-orange-400 mb-6">
                                August 18, 2025 • 1 minute of reading
                            </p>
                            <p className="text-xs md:text-sm">
                                Cut electricity costs with simple tips. Save energy,
                                boost efficiency, and lower monthly bills easily.
                            </p>
                        </motion.div>
                    </motion.div>

                </motion.div>

            </div>
        </div>
    );
}

export default Cardtitle;
