
import "../styles/about.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import identityImage from "../assets/about-identity.jpg";
import qualityImage from "../assets/about-quality.jpg";
import freedomImage from "../assets/about-freedom.jpg";

const principles = [
    {
        number: "01",
        title: "IDENTITY",
        text: "Не следуй чужому стилю. Создавай собственный.",
        image: identityImage,
    },
    {
        number: "02",
        title: "QUALITY",
        text: "Внимание к деталям. Ничего лишнего.",
        image: qualityImage,
    },
    {
        number: "03",
        title: "FREEDOM",
        text: "Выражай себя. Не ограничивай свою индивидуальность.",
        image: freedomImage,
    },
];

function About() {
    return (
        <main className="about-page">

            <section className="about-hero">
                <span>NOIR / OUR STORY</span>

                <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                >
                    BEYOND
                    <br />
                    THE <span>ORDINARY.</span>
                </motion.h1>

                <p>
                    NOIR — это больше, чем одежда.
                    Это стиль, характер и свобода быть собой.
                </p>
            </section>

            <section className="about-story">
                <div className="story-label">
                    <span>01 / THE STORY</span>
                    <span>EST. 2026</span>
                </div>

                <div className="story-content">
                    <h2>
                        NOT MADE
                        <br />
                        TO <span>FOLLOW.</span>
                    </h2>

                    <div>
                        <p>
                            NOIR создан для тех, кто не боится
                            выделяться. Мы верим, что стиль —
                            это не попытка соответствовать
                            ожиданиям, а способ показать свой
                            характер.
                        </p>

                        <p>
                            Минимализм. Смелость. Индивидуальность.
                            Три идеи, которые лежат в основе NOIR.
                        </p>
                    </div>
                </div>
            </section>

            <section className="about-philosophy">
                <div className="philosophy-heading">
                    <span>02 / WHAT WE BELIEVE</span>
                    <motion.h2
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    >
                        OUR <span>PHILOSOPHY.</span>
                    </motion.h2>
                    <p>Three principles. One identity.</p>
                </div>

                <div className="principles-grid">
                    {principles.map((item) => (
                        <motion.article
                        className="principle-card"
                        key={item.number}
                        style={{ backgroundImage: `url(${item.image})` }}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        >
                            <div className="principle-overlay">
                                <span className="principle-number">
                                    {item.number}
                                </span>
                                <div className="principle-info">
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                                <span className="principle-arrow">↗</span>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>
            <section className="about-final">
                <span>03 / THE NOIR EXPERIENCE</span>
                <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                >
                    NO RULES.
                    <br />
                    JUST <span>NOIR.</span>
                </motion.h2>
                <p>
                    Your style. Your identity. Your rules.
                </p>
                <Link to="/catalog" className="about-final-button">
                EXPLORE COLLECTION <span>↗</span>
                </Link>
            </section>

        </main>
    );
}

export default About;
