
import Button from '../button'
 import HeroExperience from '../heromodels/HeroExperience'

// Your words and image paths
const words = [
  { text: "ideas", imgPath: "/images/ideas.svg" },
  { text: "concepts", imgPath: "/images/concepts.svg" },
  { text: "designs", imgPath: "/images/designs.svg" },
  { text: "code", imgPath: "/images/code.svg" },
  { text: "ideas", imgPath: "/images/ideas.svg" },
  { text: "concepts", imgPath: "/images/concepts.svg" },
  { text: "designs", imgPath: "/images/designs.svg" },
  { text: "code", imgPath: "/images/code.svg" },
];

const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="background" />
      </div>

      <div className="hero-layout">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center md:w-full w-screen  md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                I build
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt="icon"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>that lives</h1>
              <h1>on web</h1>
            </div>
            <div className="flex flex-col">
                <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">I’m Deepanshu, a Full Stack Developer with a strong background</p>
                <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">in
              designing and developing end-to-end web solutions</p>
              <p className="text-white-50 md:text-xl relative z-10 pointer-events-none"> using modern
              front-end and back-end technologies.</p>


            </div>

            {/* <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              I’m Deepanshu, a Full Stack Developer with a strong background in
              designing and developing end-to-end web solutions using modern
              front-end and back-end technologies.
            </p> */}

            <a className='md:w-80 md:h-12 w-60 h-14' href="#work"><Button
              text="See my work"
              className="md:w-80 md:h-12 w-60 h-14"
          
            /></a>
          </div>
        </header>

        {/* RIGHT: 3D Model */}
        <figure>
          <div className="hero-3d-layout">
            <HeroExperience />
          </div>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
