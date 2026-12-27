import {useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import {supabase} from '../lib/supabase.js';
function ResetPassword() {
    const navigate=useNavigate();
    const [password, setPassword]=useState('');
    useEffect(() => {
        supabase.auth.getSession().then(({ data}) => {
            if (data.session) {
                setMessage('Сессия восстановления активна. Можно изменить пароль');
            }
        });
        const {
            data: {subscription},
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (event ==='PASSWORD_RECOVERY' && session) {
                setMessage('Ссылка подтверждена. Теперь можно изменить пароль.');
            }
        });
        return () => subscription.unsubscribe();
    }, []);
    const [message, setMessage]=useState('');
    const handleUpdatePassword=async (e) => {
        e.preventDefault();
        const {data: {session}} = await supabase.auth.getSession();
        if (!session) {
            setMessage('Ссылка недействительна или истекла. Запроси новое письмо.');
            return;
        }
        const{error}=await
        supabase.auth.updateUser({
            password,
        })
        if (error) {
            setMessage(error.message);
            return;
        }
        setMessage('Пароль упешно изменен!');
        setTimeout(() => navigate('/login'), 2000);
    };
    return (
        <main className="login-page">
            <div className="login-container">
                <h1>NEW PASSWORD<span>.</span></h1>
                <p>УСТАНОВИ НОВЫЙ ПАРОЛЬ</p>
                <form className="login-form" onSubmit={handleUpdatePassword}>
                    <label>
                        Новый пароль
                        <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Введите новый пароль"
                        minLength={6}
                        required
                        />
                    </label>
                    <button type="submit" className="login-button">
                        СОХРАНИТЬ ПАРОЛЬ
                    </button>
                </form>
                {message && <p>{message}</p>}
            </div>
        </main>
    );
};
export default ResetPassword;