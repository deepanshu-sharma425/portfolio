import React from 'react'
import Button from '../button'
import HeroExperience from '../heromodels/HeroExperience'
const ne=[
    {words:'ideas',imageP:'images/ideas.svg'},
    {words:'concepts',imageP:'images/concepts.svg'},
    {words:'designs',imageP:'images/designs.svg'},
    {words:'code',imageP:'images/code.svg'},
    {words:'ideas',imageP:'images/ideas.svg'},
    {words:'concepts',imageP:'images/concepts.svg'},
    {words:'designs',imageP:'images/designs.svg'},
    {words:'code',imageP:'images/code.svg'}
]
const Hero = () => {
  return (
    <section id='hero' className='relative overflow-hidden'>
        <div className="absolute top-0 left-0 z-10 ">
            <img src="/images/bg.png" alt="background" />
        </div>
        <div className="hero">
            {/* here the left side will come  */}
            <header className='flex flex-col justify-center md:w-full h-screen md:px-20 px-5'>
                <div className="flex flex-col gap-7">
                    <div className="hero-text">
                        <h1>I build
                            <span className='slide'>
                                <span className="wrapper">
                                    {ne.map((e)=>(
                                        <span className='flex items-center md:gap-3 gap-1 pb-2'>
                                            <img className='xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50' src={e.imageP} alt="" />
                                            <span>{e.words}</span>
                                        </span>
                                    ))}
                                </span>
                            </span>
                             </h1>
                        <h1>that lives</h1>
                        <h1> on web</h1>
                    </div>
                    <p className='text-white md:text-xl relative z-10'>I’m Deepanshu, a Full Stack Developer with a strong background in designing and developing end-to-end web solutions using modern front-end and back-end technologies.</p>
                    <Button text='See my work' className='md:w-35 md:h-16 w-60 h-14'/>
                    
                </div>

            </header>
            {/* here the right side of the 3d model will come */}
            <figure>
                <div className='hero-3d-layout'>
                    <HeroExperience/>
                </div>

            </figure>
        </div>

    </section>
  )
}

export default Hero
