import React from 'react'
const nene=[
    {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality.",
  }
]
const Featurecards = () => {
  return (
    <div className='w-full padding-x-lg'>
        <div className="mx-auto grid-3-cols ">
            {nene.map((e)=>(
                <div className='card-border rounded-xl p-8 flex flex-col gap-4'>
                    <div className='size-14 flex justify-center items-center rounded-full'>
                        <img src={e.imgPath} alt="" />
                    </div>
                    <h3 className='text-white text-2xl font-semibold mt-2'>{e.title}</h3>
                    <p className='text-white-50 text-lg'>{e.desc}</p>
                </div>
            ))}
        </div>
      
    </div>
  )
}

export default Featurecards
