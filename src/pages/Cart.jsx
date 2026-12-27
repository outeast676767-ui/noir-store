import {Link} from 'react-router-dom';
import {useCart} from '../context/CartContext.jsx';
import '../styles/cart.css';
function Cart() {
    const {cart, removeFromCart, updateQuantity}=useCart();
    console.log('CART PAGE:', cart)
    const totalPrice=cart.reduce(
        (total, item) => total + item.price * (item.quantity || 1), 0
    );
    return (
        <main className="cart-page">
            {cart.length === 0 ? (
                <div className="empty-cart">
                    <h2>ТВОЯ КОРЗИНА ПУСТА<span>.</span></h2>
                    <p>Похоже, ты ещё ничего не выбрал.</p>
                    <Link to="/catalog" className="empty-cart-button">
                    ПЕРЕЙТИ В КАТАЛОГ</Link>
                </div>
            ) : ( 
            <>
            </>
            )}
            <h1>YOUR CART<span>.</span></h1>
            <p>Товаров в корзине: {cart.length}</p>
            <p className="cart-total">
                Итого:
                 {totalPrice.toLocaleString('ru-RU')} рублей
            </p>
            <Link to="/checkout" className="checkout-link">
            ПЕРЕЙТИ К ОФОРМЛЕНИЮ
            </Link>
            <div className="cart-items">
                {cart.map((item, index) => (
                    <div className="cart-item" key={index}>
                        <img src={item.image} alt={item.name} />
                        <div>
                            <h3>{item.name}</h3>
                            <strong>{(item.price*(item.quantity || 1)).toLocaleString('ru-RU')} рублей</strong>
                            <div className="quantity-controls">
                                <button onClick={() => updateQuantity(item.id, -1)}>
                                    -
                                </button>
                                <span className="quantity-number">{item.quantity || 1}</span>
                                <button onClick={() => updateQuantity(item.id, 1)}>
                                    +
                                </button>
                            </div>
                            <button className="cart-remove"
                            onClick={() => removeFromCart(item.id)}>
                                Удалить
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
export default Cart;