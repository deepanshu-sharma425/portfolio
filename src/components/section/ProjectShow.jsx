import React from 'react'

const ProjectShow = () => {
  return (
    <div id='work' className='app-showcase'>
        <div className="w-full">
            <div className="showcaselayout">
                {/* the big one here on the left */}
                <div className="first-project-wrapper">
                    <div className="image-wrapper">
                        <img src="/images/project1.png" alt="" />
                    </div>
                    <div className="text-content">
                        <h2>Get a healthier way of living using meal mind</h2>
                        <p className='text-white-50 md:text-xl'>
                            a site build using react,framer motion,api handling,ai bot,login service
                        </p>
                    </div>
                </div>
                {/* then the right in which two projectss */}
                <div className="project-list-wrapper overflow-hidden" >
                    <div className="project">
                        <div className='image-wrapper bg-[#ffefdb]'>
                            <img src="/images/project2.png" alt="" />
                        </div>
                        <h3>task manager manage tasks</h3>
                        {/* <p>use this to manage task</p> */}

                    </div>
                    <div className="project">
                        <div className='image-wrapper bg-[#ffefdb]'>
                            <img src="/images/project2.png" alt="" />
                        </div>
                        <h3>task manager manage tasks</h3>
                        {/* <p>use this to manage task</p> */}

                    </div>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default ProjectShow
