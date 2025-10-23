import React from 'react'
const nene = [
  {
    name: "Work",
    link: "#work",
  },
  
  {
    name: "Skills",
    link: "#skills",
  }
  
];
const Navbar = () => {
  return (
    <header className="navbar scrolled">
        <div className="inner">
            <a className='logo' href="#hero">Deepanshu</a>
            <nav className='desktop'>
                <ul>
                    {nene.map((e)=>(
                        <li className='group'>
                            <a href={e.link}>
                                <span>{e.name}</span>
                                <span className="underline"></span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <a className='contact-btn group' href="#contact"><div className="inner"><span>Contact Me</span></div></a>
        </div>
    </header>
  )
}

export default Navbar
