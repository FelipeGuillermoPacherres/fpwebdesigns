import React from "react";
import { openContactModal } from "../../Components/ContactModal.jsx";
import logoSrc from "../../../../public/img/fp-web-designs-logo-white.svg"
import Divider from "../../Components/Divider.jsx";

const content = {
    es: {
        eyebrow: "EL SIGUIENTE PROYECTO PUEDE SER EL TUYO",
        title: "Tu idea merece",
        highlight: "tomar forma.",
        description: "Conversemos sobre lo que quieres construir.",
        contact: "Hablemos de tu proyecto",
        explore: "EXPLORA",
        navigation: "Navegación del pie de página",
        about: "Sobre mí",
        services: "Servicios",
        projects: "Proyectos",
        rights: "Todos los derechos reservados.",
        backToTop: "Volver arriba",
        home: "FP Web Designs — Inicio",
    },
    en: {
        eyebrow: "THE NEXT PROJECT COULD BE YOURS",
        title: "Your idea deserves",
        highlight: "to take shape.",
        description: "Let's talk about what you want to build.",
        contact: "Let's talk about your project",
        explore: "EXPLORE",
        navigation: "Footer navigation",
        about: "About me",
        services: "Services",
        projects: "Projects",
        rights: "All rights reserved.",
        backToTop: "Back to top",
        home: "FP Web Designs — Home",
    },
};

export default function Footer({
   lang = "es",
}) {
    const text = content[lang] ?? content.es;
    const year = new Date().getFullYear();

    function scrollToTop() {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth",
        });
    }

    return (
        <>
            <Divider />

            <footer className="fp-footer">
                <div className="fp-footer__container">
                    <div className="fp-footer__invitation">
                        <div>
                            <p className="fp-footer__eyebrow">
                                {text.eyebrow}
                            </p>

                            <h2 className="fp-footer__title">
                                {text.title}
                                <span>{text.highlight}</span>
                            </h2>

                            <p className="fp-footer__description">
                                {text.description}
                            </p>
                        </div>

                        <button
                            type="button"
                            className="fp-footer__contact"
                            onClick={openContactModal}
                        >
                            <span>{text.contact}</span>

                            <i
                                className="fa-solid fa-arrow-up-right-from-square"
                                aria-hidden="true"
                            />
                        </button>
                    </div>

                    <div className="fp-footer__main">
                        <div className="fp-footer__identity">
                            <a
                                className="fp-footer__logo-link"
                                href="/"
                                aria-label={text.home}
                            >
                                <img
                                    className="fp-footer__logo"
                                    src={logoSrc}
                                    alt="FP Web Designs"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>

                            <p className="fp-footer__slogan">
                                Your vision.
                                <br />
                                Built without limits.
                            </p>
                        </div>

                        <nav
                            className="fp-footer__navigation"
                            aria-label={text.navigation}
                        >
                            <p className="fp-footer__eyebrow">
                                {text.explore}
                            </p>

                            <ul>
                                <li>
                                    <a href="#sobre-mi">{text.about}</a>
                                </li>
                                <li>
                                    <a href="#servicios">{text.services}</a>
                                </li>
                                <li>
                                    <a href="#proyectos">{text.projects}</a>
                                </li>
                            </ul>
                        </nav>
                    </div>

                    <div className="fp-footer__bottom">
                        <p>
                            © {year} FP Web Designs. {text.rights}
                        </p>

                        <button
                            type="button"
                            className="fp-footer__back"
                            onClick={scrollToTop}
                        >
                            <span>{text.backToTop}</span>

                            <i
                                className="fa-solid fa-arrow-up"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </div>
            </footer>
        </>
    );
}
