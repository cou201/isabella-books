import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "@studio-freight/lenis";
import imageOne from "../../assets/imagen-prueba-isabella.jpg";
import imageTwo from "../../assets/imagen-prueba-isabella-two.jpg";
import imageThree from "../../assets/imagen-prueba-isabella-three.jpg";
import imageFour from "../../assets/imagen-prueba-isabella-four.jpg";
import imageFive from "../../assets/imagen-prueba-isabella-five.jpg";
import imageMain from "../../assets/isabella-photo.png";

import "./Home.css";
import Header from "../Header/Header";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const goToMarDeSuenos = () => {
    navigate("/mar-de-suenos");
  };
  const goToVuelveComoLaMarea = () => {
    navigate("/vuelve-como-la-marea");
  };
  const goToElSilencioDeUnaHabitacion = () => {
    navigate("/el-silencio-de-una-habitacion");
  };
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    gsap.registerPlugin(ScrollTrigger, CustomEase);

    CustomEase.create("verticalEase", "0.4, 0, 0.2, 1");
    CustomEase.create("blurEase", "0.65, 0, 0.35, 1");
    CustomEase.create("svgEase", "0.25, 0.1, 0.25, 1");

    gsap.to(".hero-image", {
      scrollTrigger: {
        trigger: ".hero",
        start: "top bottom",
        end: "center center",
        scrub: true,
      },
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.5,
      ease: "blurEase",
    });

    gsap.to(".about-text", {
      scrollTrigger: {
        trigger: ".hero",
        start: "top bottom",
        end: "center center",
        scrub: true,
      },
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1,
      ease: "verticalEase",
    });

    const galleryImages = document.querySelectorAll(".gallery-item img");
    galleryImages.forEach((item, index) => {
      gsap.fromTo(
        item,
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          delay: index * 0.1,
          ease: "verticalEase",
          scrollTrigger: {
            trigger: item.parentElement,
            start: "top bottom-=100",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    gsap.to(".gallery-caption", {
      scrollTrigger: {
        trigger: ".gallery",
        start: "top bottom",
        end: "center center",
        scrub: true,
      },
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1,
      ease: "blurEase",
    });

    const footerPaths = document.querySelectorAll(".footer-svg-paths path");
    gsap.set(footerPaths, {
      opacity: 0,
      y: 50 + Math.random() * 30,
      filter: "blur(8px)",
    });

    const footerTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".footer",
        start: "top bottom-=100",
        toggleActions: "play none none reverse",
      },
    });

    footerTl.to(footerPaths, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.4,
      ease: "svgEase",
      stagger: 0.08,
    });

    gsap.to(".footer-cta", {
      scrollTrigger: {
        trigger: ".footer",
        start: "top bottom-=200",
        end: "center center",
        toggleActions: "play none none reverse",
      },
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.2,
      ease: "verticalEase",
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <>
      <Header />
      <div className="page-wrapper">
        <section id="hero" className="hero">
          <div className="container">
            <div className="row row-svg">
              <div className="col-12">
                <div className="svg-container">
                  <svg
                    width="100%"
                    height="auto"
                    viewBox="0 0 113 19"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g fill="var(--offblack)">
                      <path d="m98.9088 18v-17.159973h13.0082v3.528003h-8.688v3.048h7.488v3.52797h-7.488v3.528h8.832v3.528z" />
                      <path d="m87.9181 18-5.712-17.159973h4.728l3.24 12.023973h.048l3.264-12.023973h4.56l-5.568 17.159973z" />
                      <path d="m77.0988 18v-17.159973h4.32v17.159973z" />
                      <path d="m66.7308 18v-13.63197h-4.992v-3.528003h14.28v3.528003h-4.968v13.63197z" />
                      <path d="m46.8616 18 6.528-17.159973h4.344l6.576 17.159973h-4.728l-1.104-3.576h-5.88l-1.104 3.576zm6.72-6.864h3.936l-1.944-6.33597h-.048z" />
                      <path d="m33.7431 18v-17.159973h13.008v3.528003h-8.688v3.048h7.488v3.52797h-7.488v3.528h8.832v3.528z" />
                      <path d="m17.9397 18v-17.159973h8.088c3.816 0 6.12 1.776003 6.12 4.896003 0 2.4-1.344 3.816-3.48 4.29597v.048c4.296.744 2.736 7.392 3.72 7.68v.24h-4.488c-.84-.72.72-5.976-2.952-5.976h-2.688v5.976zm4.32-9.50397h2.928c1.728 0 2.64-.624 2.64-2.064s-.912-2.064-2.64-2.064h-2.928z" />
                      <path d="m8.99145 18.384c-5.448 0-8.208003-3.792-8.208003-8.90401 0-5.256 2.904003-9.023996 8.328003-9.023996 4.67995 0 7.17595 2.783996 7.58395 6.767996h-4.416c-.312-1.872-1.08-3.24-3.35995-3.24-2.856 0-3.72 2.208-3.72 5.424 0 3.24001.864 5.44801 3.72 5.44801 2.30395 0 3.07195-1.368 3.35995-3.288h4.416c-.384 3.936-2.976 6.816-7.70395 6.816z" />
                    </g>
                  </svg>
                  <div className="svg-texture-overlay"></div>
                </div>
              </div>
            </div>
            <div className="row row-content">
              <div className="col-5 hero-left">
                <div className="hero-image">
                  <img src={imageMain} alt="Portrait" />
                  <div className="texture-overlay"></div>
                </div>
              </div>
              <div className="col-6 hero-right">
                <p className="about-text">
                  Soy una artista visual que explora la intersección entre los
                  paisajes mentales y la expresión creativa. Crear arte como un
                  viaje terapéutico hace que mi trabajo encarne la
                  transformación del caos interno en belleza externa. A través
                  de la práctica deliberada y la creación intuitiva, descubro
                  que el arte brinda estructura en tiempos de incertidumbre y
                  ofrece una claridad única cuando los pensamientos se vuelven
                  abrumadores. Cada obra se convierte en espejo y ventana a la
                  vez: reflejando estados internos mientras permite vislumbrar
                  futuros posibles.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="gallery">
          <div className="container">
            <div className="gallery-wrapper">
              <div className="gallery-item">
                <img src={imageOne} alt="Gallery image 1" />
                <a onClick={goToMarDeSuenos} className="overlay-button">
                  Ir a leer
                </a>
              </div>
              <div className="gallery-item">
                <img src={imageTwo} alt="Gallery image 2" />
                <a onClick={goToVuelveComoLaMarea} className="overlay-button">
                  Ir a leer
                </a>
              </div>
              <div className="gallery-item">
                <img src={imageThree} alt="Gallery image 3" />
                <a
                  onClick={goToElSilencioDeUnaHabitacion}
                  className="overlay-button"
                >
                  Ir a leer
                </a>
              </div>
              <div className="gallery-item">
                <img src={imageFour} alt="Gallery image 4" />
                <a href="/ruta-al-articulo-4" className="overlay-button">
                  Ir a leer
                </a>
              </div>
              <div className="gallery-item">
                <img src={imageFive} alt="Gallery image 5" />
                <a href="/ruta-al-articulo-5" className="overlay-button">
                  Ir a leer
                </a>
              </div>
            </div>
            <div className="gallery-caption">
              <p>
                Cuando la mente se convierte en un laberinto de pensamientos
                ansiosos, el arte ofrece un hilo que seguir. El acto de crear se
                vuelve una rebelión contra el caos interno.
              </p>
            </div>
          </div>
        </section>

        <section id="footer" className="footer">
          <div className="footer-cta">
            <a
              href="https://www.instagram.com/isa.rss/"
              className="footer-button"
            >
              Instagram
            </a>
          </div>
          <div className="footer-svg-container">
            <svg
              width="100%"
              height="auto"
              viewBox="0 0 78 19"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g className="footer-svg-paths" fill="var(--offblack)">
                <path d="m62.7985 18v-17.159973h4.32l6 10.199973h.048v-10.199973h4.32v17.159973h-4.32l-6-10.19997h-.048v10.19997z" />
                <path d="m52.8726 18.384c-5.448 0-8.496-3.792-8.496-8.97601 0-5.16 3.048-8.951996 8.496-8.951996 5.4 0 8.496 3.791996 8.496 8.951996 0 5.18401-3.096 8.97601-8.496 8.97601zm-4.08-8.97601c0 3.00001.936 5.44801 4.08 5.44801 3.12 0 4.08-2.448 4.08-5.44801 0-2.976-.96-5.424-4.08-5.424-3.144 0-4.08 2.448-4.08 5.424z" />
                <path d="m38.6212 18v-17.159973h4.32v17.159973z" />
                <path d="m30.4798 18.384c-4.488 0-7.872-2.28-7.872-6.216h4.368c0 1.992 1.512 2.736 3.456 2.736 1.608 0 2.424-.648 2.424-1.536 0-1.464-1.704-1.848-4.08-2.568-2.976-.91201-5.64-2.06401-5.64-5.13601 0-3.744 2.928-5.207996 6.624-5.207996 4.008 0 7.152 2.111996 7.272 5.591996h-4.368c-.192-1.32-1.248-2.112-2.904-2.112-1.296 0-2.208.432-2.208 1.416 0 1.152.96 1.536 3.144 2.184 3.24.96 6.576 1.872 6.576 5.42401 0 3.288-2.496 5.424-6.792 5.424z" />
                <path d="m17.0925 18v-17.159973h4.32v17.159973z" />
                <path d="m6.10183 18-5.711998-17.159973h4.728008l3.23999 12.023973h.048l3.26397-12.023973h4.56l-5.568 17.159973z" />
              </g>
            </svg>
            <div className="svg-footer-overlay"></div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
