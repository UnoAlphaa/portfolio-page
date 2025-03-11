import { CONTACT } from "../constants"
import { motion } from "framer-motion"


const Contact = () => {
  return (
    <div className="border-b border-neutral-900 pb-20">
        <motion.h2 
        whileInView={{y:0, opacity:1}}
        animate={{y:50, opacity:0}}
        transition={{duration:0.5}}
        className="text-4xl text-center my-10">Contact Me</motion.h2>
        
        <div className="text-center tracking-tighter">
        <p className="my-4">{CONTACT.address}</p>
        <p className="my-4">{CONTACT.phoneNo}</p>
        <a href="#" className="my-4 border-b">{CONTACT.email}</a>
        </div>
    </div>
  )
}

export default Contact