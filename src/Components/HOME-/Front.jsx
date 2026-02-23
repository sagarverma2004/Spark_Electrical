import { BsFillLightningFill } from "react-icons/bs";
import { FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Front() {
    return (
        <div className="relative min-h-150 w-full overflow-hidden px-4">
            {/* Background Image Wrapper */}
            <div className="absolute inset-0 z-0">
                <motion.img
                    initial={{ opacity: 0.99, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: 'backInOut' }}
                    src="https://images.pexels.com/photos/3736816/pexels-photo-3736816.jpeg"
                    alt="background"
                    className="w-full h-full object-cover brightness-50"
                />
                {/* Overlay to make text readable on mobile */}
                <div className="absolute inset-0 bg-black/40 md:bg-transparent"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-9 py-20 lg:py-40 flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* Left Side: Text Content */}
                <div className="text-white w-full lg:max-w-2xl">

                    {/* Small Top Text */}
                    <motion.h1
                        initial={{ opacity: 0, y: -30 }}   // upar se aayega
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-xl text-orange-600 font-bold mb-4"
                    >
                        24/7 Emergency Service Available
                    </motion.h1>


                    {/* Main Heading */}
                    <div className="inline-block mb-6 ">
                        <motion.p
                            initial={{ opacity: 0, x: -60 }}  // left se aayega
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, ease: 'easeIn' }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
                        >
                            Professional Electrical Services.
                        </motion.p>
                    </div>


                    {/* Description Paragraph */}
                    <motion.p
                        initial={{ opacity: 0, y: 40 }}  // neeche se aayega
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 2 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-base md:text-md leading-relaxed mb-8 max-w-xl"
                    >
                        From emergency repairs to complete rewiring, our certified electricians
                        deliver safe, reliable, and affordable electrical solutions for your home and business.
                    </motion.p>


                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}  // zoom effect
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >

                        {/* Button 1 */}
                        <motion.button
                            whileHover={{ scale: 1.0 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: 'decay', }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="px-8 py-4 bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2 rounded-lg"
                        >
                            <motion.span
                                whileHover={{ x: 5 }}
                                transition={{ type: 'tween', stiffness: 400 }}
                            >
                                <BsFillLightningFill />
                            </motion.span>
                            Book A Service
                        </motion.button>



                        {/* Button 2 */}
                        <motion.button
                            whileHover={{ scale: 1.0 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: 'decay', }}
                            viewport={{ once: true, amount: 0.2 }}
                            className="px-8 py-4 text-white hover:text-orange-600 font-semibold transition-all flex items-center justify-center gap-2 border hover:border-orange-600 duration-700 rounded-lg"
                        >
                            <motion.span
                                whileHover={{ x: 5 }}
                                transition={{ type: 'tween', stiffness: 400 }}
                            >
                                <FaPhoneAlt />
                            </motion.span>
                            Get Free Quotes
                        </motion.button>

                    </motion.div>

                </div>


                {/* Right Side: Hero Image */}
                <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                    <motion.img
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Hero-Image.png"
                        alt="Electrician"
                        className="w-full max-w-125 h-auto rounded-tl-[100px] md:rounded-tl-[200px] shadow-2xl "
                    />
                </div>

            </div>
        </div>
    );
}

export default Front;
