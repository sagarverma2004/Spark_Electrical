import { FaGoogle } from "react-icons/fa";
import { motion } from "framer-motion";

function Clientrewiew() {
  return (
    <div className="py-12 md:py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col gap-10 md:flex-row justify-between">
          {/* left-div */}
          <div className="md:w-[50%] text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2  }}
              viewport={{ once: true, amount: 0.2 }}
              className="  text-sm md:text-xl text-orange-500 font-bold tracking-wider mb-4 md:mb-7 ">
              Client Reviews

            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2  }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-2xl md:text-5xl font-bold md:w-90 mb-4 md:mb-7">
              What Our Customers Say

            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2  }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-xs md:text-md tracking-wider md:w-90 mb-4 md:mb-7">
              Don't just take our word for it. Here's what our satisfied customers have to say about our electrical services.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0, }}
              transition={{ duration: 0.8, ease: 'circInOut', delay: 0.2  }}
              viewport={{ once: true, amount: 0.2 }}
              className="px-8 py-2 md:py-4 bg-black text-white font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2 w-full md:w-fit">
              <FaGoogle />
              Read More Reviews
            </motion.button>

          </div>

          {/* Right Review Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2  }}
            viewport={{ once: true, amount: 0.2 }}
            className="md:w-[50%] bg-[#F6F2EE] px-3 md:px-10 py-12 text-center ">
            <motion.p
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2  }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-2xl md:text-3xl font-bold text-[#221E1B] mb-6">
              “Reliable Services”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2  }}
              viewport={{ once: true, amount: 0.2 }}
              className="text-[#48413B] mb-6 text-sm md:text-md  ">
              Spark Electrical handled our office lighting upgrade. They recommended energy-efficient LED solutions that have already reduced our electricity bills significantly.
            </motion.p>

            <div className="flex items-center justify-center gap-4">
              <motion.img
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2  }}
                viewport={{ once: true, amount: 0.2 }}
                src="https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/Pic-1.png"
                alt="Client"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-bold text-md leading-tight">
                  David Thompson
                </p>
                <p className="text-sm text-[#48413B]">
                  Emergency Electrical Repair
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>

  );
}

export default Clientrewiew;
