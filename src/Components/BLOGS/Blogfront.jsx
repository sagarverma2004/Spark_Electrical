import { motion } from "framer-motion"

function Blogfront() {
  return (
    <>
      <div className="brightness-50 relative overflow-hidden">
        <img src="https://images.pexels.com/photos/16552851/pexels-photo-16552851.jpeg" alt=""
          className="w-full h-screen object-cover " />
      </div>

      <div className="text-center absolute flex flex-col items-center justify-center inset-0 px-4">

        <motion.p
          initial={{ opacity: 0, y: -100, filter: "blur(4px)", scale: 0.5 }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
          transition={{ duration: 1, delay: 0.2  }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-2xl md:text-5xl font-bold font-serif max-w-175 mx-auto  text-white mb-4">
          Insights, Tips & Know-How
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 100, filter: "blur(4px)",  }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", }}
          transition={{ duration: 0.8, delay: 0.2  }}
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-180 mx-auto text-white text-sm md:text-md">
          Stay informed with expert advice from Spark Electricals.
        </motion.p>
      </div>
    </>
  )
}

export default Blogfront
