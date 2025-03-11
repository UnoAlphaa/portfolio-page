import { EXPERIENCES } from "../constants"
import { motion } from "framer-motion"

const Experience = () => {
  return (
    <div className="border-b border-neutral-900 pb-4">
        <motion.h2 
        whileInView={{y:0, opacity:1}}
        animate={{y:-100, opacity:0}}
        transition={{duration:0.5}}
        className="text-center text-4xl my-20">Experience</motion.h2>
        <div className="">
            {
            EXPERIENCES.map((experience, index)=>(
                <div className="mb-8 flex flex-wrap lg:justify-center" key={index}>
                    <>
                    <motion.div
                    initial={{y:-100, opacity:0}}
                    animate={{y:0, opacity:1}}
                    transition={{duration:1}}
                    className="w-full lg:w-1/4">
                        <p className="mb-2 text-neutral-400 text-sm">{experience.year}</p>
                    </motion.div>

                    <motion.div 
                    initial={{x:200, opacity:0}}
                    animate={{x:0, opacity:1}}
                    transition={{duration:1}}
                    className="w-full max-w-lg lg:w-3/4">
                        <h6 className="mb-2 font-semibold">{experience.role} -
                             {''} <span className="text-sm text-purple-100">{experience.company}</span></h6>
                             <p className="max-w-xl tracking-tight text-sm text-neutral-400 mb-2">{experience.description}</p>
                             {
                                experience.technologies.map((tech, index)=>(
                                    <span className="mr-2 mt-4 rounded px-3 py-2 bg-neutral-900 text-sm text-purple-800" key={index}>{tech}</span>
                                ))
                             }
                    </motion.div>
                    </>
                </div>
            ))
            }
        </div>
    </div>
  )
}

export default Experience