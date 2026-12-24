const socials = [
  { name: "GitHub", link: "https://github.com/deepanshu-sharma425" },
  { name: "X", link: "https://x.com/Deepanshus14911" },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/deepanshu-sharma-57a225281?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} Deepanshu. All rights reserved.</p>
        <ul>
          {socials.map((social) => (
            <li key={social.name}>
              <a className="text-link" href={social.link} target="_blank" rel="noopener noreferrer">
                {social.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
