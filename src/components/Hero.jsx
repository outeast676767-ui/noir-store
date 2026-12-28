import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import sneakerImage from "../assets/noir-hero.webp";
import "../styles/hero.css";
import { motion } from "framer-motion";
const MotionLink = motion(Link);
function Hero() {
    return (
        <section className="hero">
            <div className="hero-grain"></div>

            <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            >
                <motion.span
                className="hero-label"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <i></i> NEW COLLECTION — 2026
                </motion.span>
                <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                >
                    BEYOND
                    <br />
                    <span>ORDINARY.</span>
                </motion.h1>
                <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65 }}
                >
                    Не следуй за стилем.
                    Создавай собственные правила.
                    Открой новую эстетику NOIR.
                </motion.p>
                <MotionLink
                    to="/catalog"
                    className="hero-button"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.9 }}
                    >
                    EXPLORE COLLECTION
                    <ArrowUpRight size={19} />
                </MotionLink>
                <motion.div
                className="hero-meta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                >
                    <span>DESIGNED FOR THE BOLD</span>
                    <span>EST. 2026</span>
                </motion.div>
            </motion.div>

            <div className="hero-visual">
                <div className="hero-orbit"></div>
                <div className="hero-glow"></div>

                <img
                    src={sneakerImage}
                    alt="NOIR premium sneaker"
                    className="hero-sneaker"
                />

                <span className="hero-side-text">
                    NOIR — PREMIUM STREETWEAR
                </span>

                <div className="hero-index">
                    01 <span>/</span> 04
                </div>
            </div>
        </section>
    );
}

export default Hero;
