import { lazy, Suspense, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import Button from "./button";
import Titleheader from "./Titleheader";
import { gsap, useGSAP, MOTION_OK } from "../lib/motion";
import { useInView } from "../lib/useInView";

const ContactExperience = lazy(() => import("./heromodels/Contactmodel"));

const EMPTY = { name: "", email: "", message: "" };

const Contact = () => {
  const root = useRef(null);
  const formRef = useRef(null);
  const sceneRef = useRef(null);
  const { seen, inView } = useInView(sceneRef, "400px");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [form, setForm] = useState(EMPTY);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Sunrise: the daylight section rises as a dome and flattens out to fill the screen.
        gsap.fromTo(
          root.current,
          { clipPath: "inset(0% 0% 0% 0% round 50% 50% 0% 0% / 22vw 22vw 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 50% 50% 0% 0% / 0vw 0vw 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: true },
          }
        );
        gsap.from(".field, .form-actions", {
          autoAlpha: 0,
          y: 32,
          stagger: 0.1,
          scrollTrigger: { trigger: formRef.current, start: "top 82%" },
        });
      });
    },
    { scope: root }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setForm(EMPTY);
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" ref={root} className="contact">
      <div className="shell contact-layout">
        <div>
          <Titleheader title="Get in touch" sub="Have a question or an idea? Let’s talk." />

          <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Your email</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>
            <div className="form-actions">
              <Button
                type="submit"
                className="cta-ink"
                text={status === "sending" ? "Sending…" : "Send message"}
                aria-disabled={status === "sending"}
              />
              <p role="status">
                {status === "sent" && "Message sent. Thanks, I’ll get back to you."}
                {status === "error" && "That didn’t send. Check your connection and try again."}
              </p>
            </div>
          </form>
        </div>

        <div ref={sceneRef} className="contact-scene" aria-hidden="true">
          {seen && (
            <Suspense fallback={null}>
              <ContactExperience active={inView} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
