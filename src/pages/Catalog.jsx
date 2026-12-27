import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import sneakerImage from "../assets/noir-sneaker.png";
import phantomImage from "../assets/noir-phantom.png";
import eclipseImage from "../assets/noir-eclipse.png";

import "../styles/catalog.css";

function Catalog() {
    const [activeCategory, setActiveCategory] = useState("Все товары");

    const products = [
        {
            id: 1,
            name: "NOIR Shadow",
            category: "Кроссовки",
            price: "12 990 рублей",
            image: sneakerImage,
            number: "01",
            label: "NEW DROP"
        },
        {
            id: 2,
            name: "NOIR Phantom",
            category: "Одежда",
            price: "15 490 рублей",
            image: phantomImage,
            number: "02",
            label: "LIMITED"
        },
        {
            id: 3,
            name: "NOIR Eclipse",
            category: "Аксессуары",
            price: "18 990 рублей",
            image: eclipseImage,
            number: "03",
            label: "EXCLUSIVE"
        }
    ];

    const categories = [
        "Все товары",
        "Кроссовки",
        "Одежда",
        "Аксессуары"
    ];

    const filteredProducts =
        activeCategory === "Все товары"
            ? products
            : products.filter(
                product => product.category === activeCategory
            );

    return (
        <main className="catalog">

            <section className="catalog-heading">
                <motion.span
                    className="catalog-eyebrow"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    NOIR / COLLECTION 2026
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    THE COLLECTION<span>.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    Открой свою следующую любимую вещь.
                </motion.p>

                <div className="catalog-filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={
                                activeCategory === category ? "active" : ""
                            }
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="catalog-results">
                    <span>SELECTED ITEMS</span>
                    <span>
                        {String(filteredProducts.length).padStart(2, "0")}
                        {" / "}
                        {String(products.length).padStart(2, "0")}
                    </span>
                </div>

                <motion.div
                    layout
                    className="catalog-products"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product) => (
                            <motion.article
                                layout
                                key={product.id}
                                className="catalog-product"
                                initial={{opacity:0,y:45}}
                                whileInView={{opacity:1,y:0}}
                                viewport={{once:true,amount:0.2}}
                                exit={{opacity:0,scale:0.95}}
                                transition={{duration:0.7,ease:"easeOut"}}
                            >
                                <Link
                                    to={`/product/${product.id}`}
                                    className="catalog-product-link"
                                >
                                    <div className="catalog-product-image-wrap">
                                        <span className="catalog-number">
                                            {product.number}
                                        </span>

                                        <span className="catalog-badge">
                                            {product.label}
                                        </span>

                                        <motion.img
                                            src={product.image}
                                            alt={product.name}
                                            className="catalog-product-image"
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ duration: 0.5 }}
                                        />

                                        <span className="catalog-view">
                                            VIEW PRODUCT ↗
                                        </span>
                                    </div>

                                    <div className="catalog-product-info">
                                        <div>
                                            <h3>{product.name}</h3>
                                            <p>{product.category}</p>
                                        </div>

                                        <strong>{product.price}</strong>
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>

            </section>
        </main>
    );
}

export default Catalog;
