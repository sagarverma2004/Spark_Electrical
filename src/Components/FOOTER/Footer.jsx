import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import { BsFillLightningChargeFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdShare } from "react-icons/io";
import { MdEmail } from "react-icons/md";

function Footer() {
    return (
        <>
            <div className="py-15 bg-[#161412]">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between text-white ">
                        {/* Row-1 */}
                        <div className="space-y-8">
                            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                                <BsFillLightningChargeFill className="text-orange-700" />
                                Spark Electrical
                            </Link>
                            <p className="w-62">
                                Licensed, insured, and trusted since 2008.
                            </p>
                            <h1 className="flex gap-5 text-md">
                                <FaFacebook className="hover:text-orange-700 duration-500" />
                                <FaInstagram className="hover:text-orange-700 duration-500" />
                                <IoLogoYoutube className="hover:text-orange-700 duration-500" />
                                <FaXTwitter className="hover:text-orange-700 duration-500" />
                            </h1>
                        </div>

                        {/* Row-2 */}
                        <div>
                            <p className="text-xl font-bold pb-8">
                                Our Services
                            </p>
                            <ol className="leading-8">
                                <li>Emergency Repairs</li>
                                <li>Residential Electrical</li>
                                <li>Commercial Services</li>
                                <li>Panel Upgrades</li>
                                <li>LED Lighting</li>
                                <li>EV Charging</li>
                            </ol>
                        </div>

                        {/* Row-3 */}
                        <div className="flex flex-col gap-2">
                            <p className="text-xl font-bold pb-8">
                                Quik Links
                            </p>
                            <Link to="/" className="hover:text-orange-700 duration-400">
                                Home
                            </Link>
                            <Link to="/about" className="hover:text-orange-700 duration-400">
                                About
                            </Link>
                            <Link to="/services" className="hover:text-orange-700 duration-400">
                                Services
                            </Link>
                            <Link to="/projects" className="hover:text-orange-700 duration-400">
                                Projects
                            </Link>
                            <Link to="/careers" className="hover:text-orange-700 duration-400">
                                Careears
                            </Link>
                            <Link to="/testimonials" className="hover:text-orange-700 duration-400">
                                Testimonials
                            </Link>
                            <Link to="/blogs" className="hover:text-orange-700 duration-400">
                                Blogs
                            </Link>
                            <Link to="/contact" className="hover:text-orange-700 duration-400">
                                Contact
                            </Link>
                        </div>

                        {/* Row-4 */}
                        <div className="">

                            <p className="font-bold text-xl pb-8">
                                Contact us
                            </p>
                            <div className="flex flex-col gap-5">
                                <div className="flex items-center gap-5">
                                    <FaPhoneAlt className="text-5xl p-3 bg-[#EB6029] rounded-full text-white" />
                                    <div>
                                        <p className="font-bold leading-5">
                                            Call us
                                        </p>
                                        <p>
                                            (555) 123-4567
                                        </p>
                                    </div>

                                </div>
                                <div className="flex items-center gap-5">
                                    <IoMdShare className="text-5xl p-3 bg-[#EB6029] rounded-full text-white" />
                                    <div>
                                        <p className="font-bold leading-5">
                                            Send Email
                                        </p>
                                        <p>
                                            info@spa.com
                                        </p>
                                    </div>


                                </div>
                                <div className="flex items-center gap-5">
                                    <MdEmail className="text-5xl p-3 bg-[#EB6029] rounded-full text-white" />
                                    <div>
                                        <p className="font-bold leading-5">
                                            Address
                                        </p>
                                        <p className="w-50">
                                            45 Main Street, Suite 200 Dallas, TX 75201
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer;
