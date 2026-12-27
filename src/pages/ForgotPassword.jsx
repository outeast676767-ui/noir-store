import {useState} from 'react';
import {Link} from 'react-router-dom';
import { supabase } from '../lib/supabase.js';
function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const handleReset=async (e) => { e.preventDefault();
        setMessage('Отправлено письмо...');
        try {
            const {data, error} = await
            supabase.auth.resetPasswordForEmail(
                email.trim(),
                {
                    redirectTo:
                    'http://192.168.0.15:5173/reset-password',
                }
            );
            console.log('Supabase data:', data);
            console.log('Supabase error:', error);
            if (error) {
                setMessage(error.message);
                return;
            }
            setMessage('Запрос принят. Проверь почту и папку <<Спам>>.');
        } catch (err) {
            console.error(err);
            setMessage('Ошибка соединения с Supabase.');
        }
    };
    console.log('Кнопка восстановление нажата');
    return (
        <main className="login-page">
            <div className="login-container">
                <h1>RESET PASSWORD<span>.</span></h1>
                <p>ВОССТАНОВЛЕНИЕ ПАРОЛЯ NOIR</p>
                <form className="login-form" onSubmit={handleReset}>
                    <label>
                        Email
                        <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@mail.com"
                        required
                        />
                    </label>
                    <button type="submit" className="login-button">
                        ОТПРАВИТЬ ПИСЬМО
                    </button>
                </form>
                {message && <p>{message}</p>}
                <p className="login-register">
                    <Link to="/login">Вернуться ко входу</Link>
                </p>
            </div>
        </main>
    );
};
export default ForgotPassword;