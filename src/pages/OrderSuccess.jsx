import {Link} from 'react-router-dom';
function OrderSuccess() {
    return (
        <main className="success-page">
            <div className="success-content">
                <h1>ORDER CONFIRMED<span>.</span></h1>
                <p>Спасибо за покупку в NOIR.</p>
                <p>Ваш заказ успешно оформлен.</p>
                <Link to="/catalog" className="success-button">
                ВЕРНУТЬСЯ В КАТАЛОГ
                </Link>
            </div>
        </main>
    );
}
export default OrderSuccess;