import {useCart} from '../context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';
function Checkout() {
    const {cart, setCart} = useCart();
    const navigate=useNavigate();
    const totalPrice=cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );
    const handleOrder= async (event) => {
        event.preventDefault();
        if (cart.length===0) {
            alert('Корзина пуста');
            return;
        };
        const {data: {user}, error:
        useError} = await
        supabase.auth.getUser();
        if (useError || !user) {
            alert('Необходимо войти в аккаунт');
            return;
        };
        const {error: orderError}= await
        supabase
        .from('orders')
        .insert({
            user_id: user.id,
            items: cart,
            total: totalPrice
        });
        if (orderError) {
            console.error(orderError.message);
            alert('Не удалось сохранить заказ');
            return;
        };
        setCart([]);
        navigate('/order-success');
    }
    return (
        <main className="checkout-page">
            <h1>CHECKOUT<span>.</span></h1>
            <p>ЗАВЕРШЕНИЕ ЗАКАЗА</p>
            <form className="checkout-form" onSubmit={handleOrder}>
                <label>
                    Имя и фамилия
                    <input type="text" placeholder="Ваше имя" required />
                </label>
                <label>
                    Телефон
                    <input type="tel" placeholder="+7 (___) ___-__-__" required />
                </label>
                <label>
                    Email
                    <input type="email" placeholder="example@mail.com" required />
                </label>
                <label>
                    Адрес доставки
                    <input type="text" placeholder="Город, улица, дом, квартира" required />
                </label>
                <button type="submit" className="checkout-button">
                    ОФОРМИТЬ ЗАКАЗ
                </button>
            </form>
            <div className="checkout-total">
                <span>ИТОГО:</span>
                <strong>{totalPrice.toLocaleString('ru-RU')} рублей</strong>
            </div>
        </main>
    );
}
export default Checkout;