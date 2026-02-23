import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

function Cardsreview() {
    return (
        <>
            <div className="py-12 md:py-30 bg-[#F6F2EE] px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto">

                    {/* cards */}
                    <div className="inline-grid grid-cols-1 md:grid-cols-3 gap-5">

                        {/* cards-3 div */}
                        <div className="flex flex-col gap-5">

                            {/* card-1 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">

                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                            viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md  ">
                                    “Absolutely the best electrical service I’ve ever experienced. We lost power during a heavy rainstorm and called them at midnight. Not only did they pick up immediately, but a licensed electrician was at our doorstep in under 45 minutes. He quickly diagnosed the fault, explained everything clearly, and restored power without cutting corners. The professionalism, speed, and care shown were unmatched. I wouldn’t call anyone else now.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}

                                        src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Tom-Etienne.png"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">
                                            David Thompson
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            Emergency Electrical Repair
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* card-2 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                            viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md ">
                                    “Quick, clean, and professional. The technician was friendly and explained everything clearly.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }} viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/1133742/pexels-photo-1133742.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">

                                            Madison Bennett
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            LED Lighting Installation
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* card-3 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                        viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md ">
                                    “From quote to completion, their service was seamless. Installed LED lighting in our office with zero disruption.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    < motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/1009904/pexels-photo-1009904.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">
                                            Roos Hofman
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            Residential Electrical
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                        </div>


                        {/* 2nd-div */}
                        {/* cards-3 div */}
                        <div className="flex flex-col gap-5">

                            {/* card-1 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                        viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md  ">
                                    “Quick, clean, and professional. The technician was friendly and explained everything clearly.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">
                                            Jean Gray
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            Emergency Repair
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* card-2 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                        viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md  ">
                                    “I needed a complete rewiring for my 30-year-old home. The team at BrightVolt walked me through the process, provided a detailed quote, and executed everything ahead of schedule. They even cleaned up after themselves! True professionals.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">
                                            Denise Fisher
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            Electrical Consultation

                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* card-3 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                        viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md  ">
                                    “Super fast, no hassle, and affordable pricing. Will hire again.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">
                                            Roy May
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            Fan Installation

                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                        </div>

                        {/* 3rd-div */}
                        {/* cards-3 div */}
                        <div className="flex flex-col gap-5">

                            {/* card-1 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                        viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md  ">
                                    “From quote to completion, their service was seamless. Installed LED lighting in our office with zero disruption.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/3220360/pexels-photo-3220360.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">

                                            Anthony Perez
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            Commercial Electrical
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* card-2 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                        viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md  ">
                                    “Very responsive customer support. They helped me understand what I needed and didn’t oversell. Honest and transparent service.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">

                                            Jordan Murphy
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            EV Charging Station
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                            {/* card-3 */}
                            <div className="bg-white p-8 rounded-md md:rounded-none shadow-md shadow-gray-300 md:shadow-none">
                                {/* ⭐ Stars - Only Stars Rotate */}
                                <div className="text-orange-600 text-md md:text-xl flex gap-1 md:gap-3 items-center mb-5 md:mb-10">

                                    {[0.2, 0.3, 0.4, 0.5, 0.6].map((delay, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, rotate: -180, scale: 0 }}
                                            whileInView={{ opacity: 1, rotate: 360, scale: 1 }}
                                            transition={{
                                                duration: 0.8,
                                                delay: delay,
                                                type: "spring",
                                                stiffness: 120
                                            }}
                                        viewport={{ once: true }}
                                        >
                                            <FaStar />
                                        </motion.div>
                                    ))}

                                </div>

                                <motion.p
                                    initial={{ opacity: 0, y: 100, filter: "blur(4px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="text-[#48413B] mb-6 text-sm md:text-md  ">
                                    “Loved the way they handled the emergency. Calm, focused, and got the job done safely.”
                                </motion.p>

                                <div className="flex items-center gap-4">
                                    <motion.img
                                        initial={{ opacity: 0, x: -80, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        src="https://images.pexels.com/photos/27661934/pexels-photo-27661934.jpeg"
                                        alt="Client"
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: 100, filter: "blur(4px)" }}
                                        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="text-left">
                                        <p className="font-bold text-md leading-tight">

                                            Tom Etienne
                                        </p>
                                        <p className="text-sm text-[#48413B]">
                                            Emergency Electrical Repair
                                        </p>
                                    </motion.div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cardsreview;
