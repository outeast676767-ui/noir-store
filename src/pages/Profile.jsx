import {useEffect, useState} from 'react';
import {supabase} from '../lib/supabase.js';
import {useNavigate} from 'react-router-dom';
function Profile() {
    const navigate=useNavigate();
    const handleLogout=async() => {
        await supabase.auth.signOut();
        navigate('/login');
    };
    const [user, setUser]=useState(null);
    const [orders, setOrders]=useState([]);
    useEffect(() => {
        supabase.auth.getUser().then(({data,
            error
        }) => {
            if (!error) {
                setUser(data.user);
            }
        });
    }, []);
    useEffect(() => {
        if (!user) return;
        const fetchOrders=async() => {
            const {data, error} = await supabase
            .from('orders')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', {ascending: false});
            if (error) {
                console.error(error.message);
                return;
            }
            setOrders(data);
        };
        fetchOrders();
    }, [user]);
    return (
        <div className="min-h-screen bg-[#080808] text-white px-6 py-12 md:px-16">
            <h1 className="text-4xl md:text-5xl font-bold tracking-widest">
                MY <span className="text-red-600">NOIR</span>
            </h1>
            <p className="mt-3 text-sm tracking-[0.3em] text-gray-500 uppercase">
                Личный кабинет
            </p>
            <button onClick={handleLogout} className="mt-6 border
            border-red-600 text-red-500 px-6 py-2 rounded-lg hover:bg-red-600
            hover:text-white transition">
                ВЫЙТИ ИЗ АККАУНТА
            </button>
            {user ? (
                <p className="mt-4 text-gray-400">
                    {user.user_metadata?.name || user.email}
                </p>
            ) :( 
                <p className="mt-4 text-gray-400">
                    Загрузка профиля...
                </p>
            )}
            <h2 className="mt-14 mb-6 text-2x1 font-semibold tracking-widest">
                ИСТОРИЯ <span className="text-red-600">ЗАКАЗОВ</span>
            </h2>
            <div className="w-20 h-1 bg-red-600 mb-8"></div>
            {orders.length===0 ? (
                <p className="text-gray-500">
                    У вас пока нет заказов
                </p>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="border border-gray-800
                        bg-[#111111] p-6 rounded-2xl hover:border-red-600/60 transition
                        duration-300">
                            <p>Заказ №{order.id}</p>
                            <p className="mt-3 text-xl font-semibold">
                                {order.total} рублей
                            </p>
                            <div className="mt-3">
                                {order.items.map((item, index) => (
                                    <p key={index} className="text-gray-400 mt-2 text-sm">
                                        {item.name} &times; {item.quantity}
                                    </p>
                                ))}
                            </div>
                            <p className="text-gray-500">
                                {new Date(order.created_at).toLocaleDateString('ru-RU')}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export default Profile;