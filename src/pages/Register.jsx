import {useState} from 'react';
import {Link} from 'react-router-dom';
import { supabase } from '../lib/supabase.js';
function Register() {
    const [name, setName]=useState('');
    const [email, setEmail]= useState('');
    const [password, setPassword]=useState('');
    const handleRegister=async(e) => {
        e.preventDefault();
        const {data, error}=await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name: name,
                },
            },
        });
        if (error) {
            alert(error.message);
            return;
        }
        alert('Регистрация успешна! Проверь почту для подтверждения.');
    };
    return (
        <main className="register-page">
            <div className="register-container">
                <h1>CREATE ACCOUNT<span>.</span></h1>
                <p>СОЗДАЙ АККАУНТ NOIR</p>
                <form className="register-form"
                onSubmit={handleRegister}>
                    <label>
                        Имя
                        <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ваше имя"
                        required
                        />
                    </label>
                    <label>
                        Email
                        <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@email.com"
                        required
                        />
                    </label>
                    <label>
                        Пароль
                        <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Придумайте пароль"
                        required
                        />
                    </label>
                    <button type="submit" className="register-button">
                        СОЗДАТЬ АККАУНТ
                    </button>
                </form>
                <p className="register-login">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </div>
        </main>
    );
};
export default Register;