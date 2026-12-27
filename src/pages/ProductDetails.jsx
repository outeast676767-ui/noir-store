
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

import sneakerImage from "../assets/noir-sneaker.png";
import phantomImage from "../assets/noir-phantom.png";
import eclipseImage from "../assets/noir-eclipse.png";

import "../styles/product-details.css";

import shadowBg from "../assets/noir-product-bg(1).png";
import phantomBg from "../assets/noir-product-bg(2).png";
import eclipseBg from "../assets/noir-product-bg(3).png";

import { useState, useEffect } from "react";

import shadow1 from "../assets/product-gallery/shadow(1).jpg";
import shadow2 from "../assets/product-gallery/shadow(2).jpg";
import shadow3 from "../assets/product-gallery/shadow(3).jpg";

import phantom2 from "../assets/product-gallery/phantom(2).jpg";
import phantom3 from "../assets/product-gallery/phantom(3).jpg";

import eclipse1 from "../assets/product-gallery/eclipse(1).jpg";
import eclipse2 from "../assets/product-gallery/eclipse(2).jpg";
function ProductDetails() {
    const products = [
        {
            id: 1,
            name: "NOIR Shadow",
            category: "PREMIUM SNEAKERS",
            price: 12990,
            image: sneakerImage,
            description: "Эксклюзивные кроссовки NOIR с современным дизайном.",
            background: shadowBg,
            gallery: [
                sneakerImage,
                shadow1,
                shadow2,
                shadow3
            ],
        },
        {
            id: 2,
            name: "NOIR Phantom",
            category: "STREETWEAR",
            price: 15490,
            image: phantomImage,
            description: "Стильная коллекция NOIR для повседневного образа.",
            background: phantomBg,
            gallery: [
                phantomImage,
                phantom2,
                phantom3
            ],
        },
        {
            id: 3,
            name: "NOIR Eclipse",
            category: "LIMITED EDITION",
            price: 18990,
            image: eclipseImage,
            description: "Эксклюзивная лимитированная коллекция NOIR.",
            background: eclipseBg,
            gallery: [
                eclipseImage,
                eclipse1,
                eclipse2,
            ]
        }
    ];

    const { id } = useParams();
    const [activeImage, setActiveImage] = useState(0);
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    useEffect(() => {
        setActiveImage(0);
    }, [id]);
    const [backgroundPosition, setBackgroundPosition] = useState({
        x: 50,
        y: 50
    });
    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setBackgroundPosition({
            x: 50 + (x - 50) * 0.08,
            y: 50 + (y - 50) * 0.08
        });
    };
    const { addToCart } = useCart();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return <h1>Товар не найден</h1>;
    }
        useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isGalleryOpen) return;
            if (e.key === "Escape") {
                setIsGalleryOpen(false);
            }
            if (e.key === "ArrowRight") {
                setActiveImage((prev) => (prev + 1) % product.gallery.length);
            }
            if (e.key === "ArrowLeft") {
                setActiveImage((prev) =>
                    (prev - 1 + product.gallery.length) % product.gallery.length
                );
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isGalleryOpen, product]);

    return (
        <main className="product-details"
        style={{
            backgroundImage: `linear-gradient(rgba(5, 5, 5, 0.45), rgba(5, 5, 5, 0.75)), url("${product.background}")`,
            backgroundSize: "cover",
            backgroundPosition: `${backgroundPosition.x}% ${backgroundPosition.y}%`,
            backgroundRepeat: "no-repeat"
            }}
        onMouseMove={handleMouseMove}
            >
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                PRODUCT DETAILS
            </motion.h1>

            <div className="details-layout">

                <motion.img
                key={`${product.id}-${activeImage}`}
                src={(product.gallery || [product.image])[activeImage]}
                alt={product.name}
                className="details-image"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                onClick={() => setIsGalleryOpen(true)}
                style={{ cursor: "zoom-in" }}
                />
                {product.gallery && (
                    <div className="details-gallery">
                        {product.gallery.map((image, index) => (
                            <motion.button
                            key={index}
                            className={`gallery-thumbnail ${
                                activeImage === index ? "active" : ""
                            }`}
                            onClick={() => setActiveImage(index)}
                            whileHover={{ scale: 1.08, y: -4 }}
                            whileTap={{ scale: 0.94 }}
                            animate={{
                                borderColor:
                                activeImage === index ? "#e00032" : "rgba(255,255,255,0.12)",
                                boxShadow:
                                activeImage === index
                                ? "0 0 20px rgba(220,0,45,0.35)"
                                : "0 0 0px rgba(220,0,45,0)"
                            }}
                            transition={{ duration: 0.25 }}
                            >
                                <img src={image} alt={`${product.name} ${index + 1}`} />
                            </motion.button>
                        ))}
                    </div>
                )}

                <motion.div
                    className="details-info"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2>{product.name}</h2>

                    <p className="details-category">
                        {product.category}
                    </p>

                    <strong className="details-price">
                        {product.price.toLocaleString("ru-RU")} рублей
                    </strong>

                    <p className="details-description">
                        {product.description}
                    </p>

                    <motion.button
                    className="details-buy"
                    onClick={() => addToCart(product)}
                    whileHover={{
                        scale: 1.04,
                        boxShadow: "0 0 15px rgba(220, 0, 45, 0.5), 0 0 35px rgba(220, 0, 45, 0.25)"
                    }}
                    whileTap={{
                        scale: 0.96,
                        boxShadow: "0 0 25px rgba(255, 0, 55, 0.7)"
                    }}
                    transition={{ duration: 0.25 }}
                    >
                        ДОБАВИТЬ В КОРЗИНУ
                    </motion.button>
                </motion.div>

            </div>
            <AnimatePresence>
                {isGalleryOpen && (
                    <motion.div
                    className="gallery-modal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsGalleryOpen(false)}
                    >
                        <button
                        className="gallery-close"
                        onClick={() => setIsGalleryOpen(false)}
                        >
                            <X size={28} />
                        </button>
                        <button
                        className="gallery-arrow gallery-prev"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveImage((prev) =>
                                (prev - 1 + product.gallery.length) %
                                product.gallery.length
                            );
                        }}
                        >
                            <ChevronLeft size={35} />
                        </button>
                        <motion.img
                        key={activeImage}
                        src={(product.gallery || [product.image])[activeImage]}
                        alt={product.name}
                        className="gallery-modal-image"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        />
                        <button
                        className="gallery-arrow gallery-next"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveImage((prev) =>
                                (prev + 1) % product.gallery.length
                            );
                        }}
                        >
                            <ChevronRight size={35} />
                        </button>
                        <span className="gallery-counter">
                            {activeImage + 1} / {product.gallery.length}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

        </main>
    );
}

export default ProductDetails;