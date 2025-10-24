import React from 'react'

const ProjectShow = () => {
  return (
    <div id='work' className='app-showcase'>
        
      <div className="w-full">
        <h1 className='flex-center p-4 text-5xl mb-4'>Projects</h1>
        <div className="showcaselayout">
            
          
          {/* FIRST PROJECT */}
          <div className="first-project-wrapper relative z-50">
            <div className="image-wrapper bg-gray-200 rounded-2xl relative z-50">
              <a 
                href="https://meal-mind-chi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full relative z-50"
              >
                <img src="/images/meal mind.png" alt="Meal Mind" className="block  object-contain" />
              </a>
            </div>
            <div className="text-content">
              <h2>Get a healthier way of living using meal mind</h2>
              <p className='text-white-50 md:text-xl'>
                a site built using React, Framer Motion, API handling, AI bot,
              </p>
            </div>
          </div>

          {/* OTHER PROJECTS */}
          <div className="project-list-wrapper overflow-hidden">
            
            {/* TASK TIDE */}
            <div className="project relative z-50">
              <div className='image-wrapper bg-[#ffefdb] relative z-50'>
                <a href="https://deepanshu-sharma425.github.io/weather_site/"><img src="/images/Forecast flow.png" alt="Project 2" className="block w-full h-full object-contain  rounded-2xl pt-5 pb-3" /></a>
                
              </div>
              
              <h2>Forecast Flow</h2>
            </div>
            
            {/* PROJECT 2 */}
            <div className="project relative z-50">
              <div className='image-wrapper bg-[#ffefdb] relative z-50'>
                <a href="https://taskmirror.vercel.app/"><img src="/images/task tide.png" alt="Project 2" className="block w-full h-full object-contain  rounded-2xl pt-5 pb-3" /></a>
                
              </div>
              
              <h2>Task Mirror-manage tasks</h2>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectShow
