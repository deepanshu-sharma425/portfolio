const nee = [
  
  {
    name: "GITHUB",
    imgPath: "/images/11.png",
    link:"https://github.com/deepanshu-sharma425"

  },
  {
    name: "x",
    imgPath: "/images/x.png",
    link:"https://x.com/Deepanshus14911"
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    link:""
  },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
        </div>
        <div className="socials">
          {nee.map((p, index) => (
            <div key={index} className="icon">
              <a href={p.link}><img src={p.imgPath} alt="social icon" /></a>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Deepanshu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;