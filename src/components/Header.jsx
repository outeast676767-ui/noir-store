import {ShoppingBag} from 'lucide-react';
import { useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {useCart} from '../context/CartContext.jsx';
import {supabase} from '../lib/supabase.js';
import "../styles/header.css";
function Header() {
    const [user, setUser] = useState(null)
    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setUser(data.session?.user ?? null);
        });
        const {data: {subscription}} = supabase.auth.onAuthStateChange((_event, session) =>{
            setUser(session?.user ?? null);
        });
        return () =>
            subscription.unsubscribe();
    }, []);
    const handlerLogout=async() => {
        const {error}=await supabase.auth.signOut();
        if (error) {
            console.error(error.message);
            return;
        }
        window.location.href='/login';
    };
    const {cart}=useCart();
    return(
        <header className="header">
            <a href="/" className="logo">NOIR<span>.</span></a>
            <nav className="nav">
                <a href="/">Главная</a>
                <a href="/catalog">Каталог</a>
                <a href="/about">О нас</a>
                <a href="/contacts">Контакты</a>
                {user ? (<>
                    <Link to="/profile">
                        ПРОФИЛЬ
                        </Link>
                    <button onClick={handlerLogout}>
                        ВЫЙТИ
                    </button>
                    </>
                ) : (
                    <Link to="/login">ВOЙТИ</Link>
                )}
            </nav>
            <Link to="/cart" className="cart-button">
            <ShoppingBag size={20} />
            <span>
                Корзина ({cart.reduce((total, item) => total + item.quantity, 0)})
            </span>
            </Link>
        </header>
    );
}
export default Header;