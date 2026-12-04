import { useState } from "react";
import { motion } from "motion/react";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { github, pineapple, pineappleHover } from "../assets";
import { projects } from "../constants";
import { fadeIn, textVariant, staggerContainer } from "../utils/motion";

const ProjectCard = ({
  id,
  name,
  description,
  image,
  repo,
  demo,
  index,
  active,
  handleClick,
}) => {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className={`relative ${
        active === id ? "lg:flex-[3.5] flex-10" : "lg:flex-[0.5] flex-2"
      } flex items-center justify-center min-w-[170px] 
      h-[420px] cursor-pointer card-shadow`}
      onClick={() => handleClick(id)}
    >
      <div
        className={`absolute top-0 left-0 z-10 bg-jetLight h-full w-full rounded-[24px]
        transition-opacity duration-300 ${active === id ? "opacity-[0.15]" : "opacity-[0.5]"}`}
      ></div>

      <img
        src={image}
        alt={name}
        className="absolute w-full h-full object-cover rounded-[24px]"
      />

      {active !== id ? (
        <div className="flex items-center justify-start pr-18">
          <h3
            className="font-extrabold font-beckman uppercase w-[200px] h-[30px] 
        whitespace-nowrap sm:text-[27px] text-[18px] text-timberWolf tracking-[1px]
        [text-shadow:0_2px_6px_rgba(0,0,0,0.6)]
        absolute z-0 lg:bottom-28 lg:-rotate-90 lg:origin-[0,0]
        leading-none z-20"
          >
            {name}
          </h3>
        </div>
      ) : (
        <>
          <div
            className="absolute bottom-0 px-8 pb-8 pt-20 justify-start w-full
            flex-col bg-linear-to-t from-black/85 via-black/60 to-transparent
            rounded-b-[24px] z-20"
          >
            <div className="absolute top-0 right-0 m-3">
              <div
                onClick={() => window.open(repo, "_blank")}
                className="bg-night sm:w-11 sm:h-11 w-10 h-10 rounded-full 
                  flex justify-center items-center cursor-pointer
                  sm:opacity-[0.9] opacity-[0.8]"
              >
                <img
                  src={github}
                  alt="source code"
                  className="w-4/5 h-4/5 object-contain"
                />
              </div>
            </div>

            <h2
              className="font-bold sm:text-[32px] text-[24px]
              text-timberWolf uppercase font-beckman sm:mt-0 -mt-4
              [text-shadow:0_2px_6px_rgba(0,0,0,0.5)]"
            >
              {name}
            </h2>
            <p
              className="text-white/90 sm:text-[15px] text-[13px]
              max-w-3xl sm:leading-[24px] leading-[20px]
              font-poppins tracking-[0.5px] mt-1"
            >
              {description}
            </p>
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="live-demo relative z-10 flex justify-center items-center gap-1
    sm:text-[16px] text-[14px] text-timberWolf font-bold font-beckman
    py-5 pl-2 pr-3 whitespace-nowrap sm:w-[138px] sm:h-[50px] w-[125px] h-[46px]
    rounded-[10px] glassmorphism sm:mt-[22px] mt-[16px]
    hover:bg-battleGray hover:text-timberWolf/75
    transition duration-200 ease-in-out"
            >
              <img
                src={hovered ? pineappleHover : pineapple}
                alt=""
                className="sm:w-[34px] sm:h-[34px] w-[30px] h-[30px] object-contain"
              />
              LIVE DEMO
            </a>
          </div>
        </>
      )}
    </motion.div>
  );
};

const Projects = () => {
  const [active, setActive] = useState("project-3");

  return (
    <div className="-mt-24">
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>Case Studies</p>
        <h2 className={`${styles.sectionHeadTextLight}`}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-4 text-taupe text-[18px] max-w-3xl leading-[30px]"
        >
          These projects highlight my experience in software engineering,
          backend development, and data-driven application design. Each project
          reflects my approach to solving problems through thoughtful
          engineering and exploring new technologies. Click on any project to
          learn more, watch a live demo, and view the repository.
        </motion.p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
        className={`${styles.innerWidth} mx-auto flex flex-col`}
      >
        <div className="mt-[50px] flex lg:flex-row flex-col min-h-[70vh] gap-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              index={index}
              {...project}
              active={active}
              handleClick={setActive}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Projects, "projects");
