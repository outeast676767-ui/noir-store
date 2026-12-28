
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { useNavigate } from 'react-router-dom';
import '../styles/profile.css';

function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };

    useEffect(() => {
        supabase.auth.getUser().then(({ data, error }) => {
            if (!error) {
                setUser(data.user);
            }
        });
    }, []);

    useEffect(() => {
        if (!user) return;

        const fetchOrders = async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) {
                console.error(error.message);
                return;
            }

            setOrders(data);
        };

        fetchOrders();
    }, [user]);

    return (
        <div className="profile-page">

            <div className="profile-header">
                <div>
                    <h1 className="profile-title">
                        MY <span>NOIR</span>
                    </h1>

                    <p className="profile-subtitle">
                        Личный кабинет
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="profile-logout"
                >
                    ВЫЙТИ ИЗ АККАУНТА
                </button>
            </div>

            {user ? (
                <div className="profile-user">
                    {user.user_metadata?.name || user.email}
                </div>
            ) : (
                <div className="profile-user">
                    Загрузка профиля...
                </div>
            )}

            <section>
                <h2 className="profile-section-title">
                    ИСТОРИЯ <span>ЗАКАЗОВ</span>
                </h2>

                <div className="profile-line"></div>

                {orders.length === 0 ? (
                    <p className="profile-empty">
                        У вас пока нет заказов
                    </p>
                ) : (
                    <div className="profile-orders">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="profile-order"
                            >
                                <p className="profile-order-number">
                                    Заказ №{order.id}
                                </p>

                                <p className="profile-order-total">
                                    {order.total} ₽
                                </p>

                                <div>
                                    {order.items.map((item, index) => (
                                        <p
                                            key={index}
                                            className="profile-order-item"
                                        >
                                            {item.name} × {item.quantity}
                                        </p>
                                    ))}
                                </div>

                                <p className="profile-order-date">
                                    {new Date(order.created_at).toLocaleDateString('ru-RU')}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
}

export default Profile;
