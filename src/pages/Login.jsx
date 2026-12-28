import {useState} from 'react';
import {supabase} from '../lib/supabase.js';
import {Link} from 'react-router-dom';
import {useNavigate} from 'react-router-dom';
function Login() {
    const navigate=useNavigate();
    const [message, setMessage]=useState('');
    const [email, setEmail]= useState('');
    const [password, setPassword]= useState('');
    const handleLogin=async (e) => {
        e.preventDefault();
        console.log("LOGIN BUTTON CLICKED");
        setMessage('Выполняется вход...');
        const {data, error} = await
        supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
        });
        console.log("LOGIN RESULT:", {
            hasSession: Boolean(data?.session),
            hasUser: Boolean(data?.user),
            error: error?.message ?? null,
        });
        if (error) {
            setMessage(error.message);
            return;
        }
        setMessage('Вход выполнен успешно!');
        setTimeout(() => {
            navigate('/');
        }, 1000);
    };
    return (
        <main className="login-page">
            <div className="login-container">
                <h1>WELCOME BACK<span>.</span></h1>
                <p>ВОЙТИ В АККАУНТ NOIR</p>
                <form className="login-form" onSubmit={handleLogin}>
                    <label>
                        Email
                        <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@example.com"
                        required
                        />
                    </label>
                    <label>
                        Пароль
                        <input
                        type="password"
                        value={password}
                        onChange={(e) =>
                        setPassword(e.target.value)}
                        placeholder="Введите пароль"
                        required
                        />
                    </label>
                    <Link to="/forgot-password">Забыли пароль?</Link>
                    <button type="submit" className="login-button">
                        ВОЙТИ В АККАУНТ
                    </button>
                </form>
                <p className="login-register">
                    Нет аккаунта? <Link to="/register">
                    Зарегистрироваться</Link>
                </p>
            </div>
        </main>
    );
};
export default Login;
