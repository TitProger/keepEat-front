// src/components/Registration.tsx
import { useState } from 'react';
import axios from 'axios';

const Registration: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await axios.post('http://localhost:3000/auth/register', {
                email,
                password,
            });

            // Если запрос успешен, выводим сообщение от сервера
            setMessage(response.data);
            console.log('Успешная регистрация:', response.data);

        } catch (error) {
            // Обрабатываем ошибку, если запрос не удался
            if (axios.isAxiosError(error) && error.response) {
                setMessage(error.response.data.message);
                console.error('Ошибка регистрации:', error.response.data);
            } else {
                setMessage('Произошла неизвестная ошибка');
                console.error('Неизвестная ошибка:', error);
            }
        }

        setEmail('');
        setPassword('');
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Регистрация</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label>
                        Email:
                        <br />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ width: '100%', padding: '8px' }}
                        />
                    </label>
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>
                        Пароль:
                        <br />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ width: '100%', padding: '8px' }}
                        />
                    </label>
                </div>
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Зарегистрироваться
                </button>
            </form>
            {message && <p style={{ color: 'red' }}>{message}</p>}
        </div>
    );
};

export default Registration;