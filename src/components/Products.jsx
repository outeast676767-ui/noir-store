import sneakerImage from '../assets/noir-sneaker.png';
import phantomImage from '../assets/noir-phantom.png';
import eclipseImage from '../assets/noir-eclipse.png';
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import "../styles/products.css";
import { useCart } from "../context/CartContext.jsx";
const products=[
    {
        id: 1,
        name: 'NOIR Shadow',
        category: 'Sneakers',
        price: '12 990 рублей',
        number: '01',
        image: sneakerImage
    },
    {
        id: 2,
        name: 'NOIR Phantom',
        category:'Streetwear',
        price: '15 490 рублей',
        number: '02',
        image: phantomImage
    },
    {
        id: 3,
        name: 'NOIR Eclipse',
        category: 'Limited Edition',
        price: '18 990 рублей',
        number: '03',
        image: eclipseImage
    },
];
function Products() {
    const { addToCart } = useCart();
    return (
        <section className="products">
            <div className="products-heading">
                <div>
                    <span>CURATED SELECTION</span>
                    <h2>POPULAR PRODUCTS<span>.</span></h2>
                </div>
                <p>01 - 03 / COLLECTION</p>
            </div>
            <div className="products-grid">
                {products.map((product) => (
                    <motion.article
                    className="product-card"
                    key={product.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.7,
                        ease: "easeOut",
                        delay: product.id * 0.15
                    }}
                    >
                        <div className="product-image">
                            <span className="product-number">{product.number}</span>
                            <span className="product-badge">
                                {product.id===1 ? 'NEW':
                                product.id===2 ? 'LIMITED':
                                'EXCLUSIVE'}
                            </span>
                            <img
                            className="product-photo"
                            src={product.image}
                            alt={product.name}
                            />
                        </div>
                        <div className="product-info">
                            <div>
                                <h3>{product.name}</h3>
                                <p>{product.category}</p>
                            </div>
                            <strong>{product.price}</strong>
                        </div>
                        <button className="product-add"
                        onClick={() => addToCart({
                            ...product,
                            price: Number(product.price.replace(/\D/g, ""))
                        })}>
                            <ShoppingBag size={17} />
                            Добавить в корзину
                        </button>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
export default Products;