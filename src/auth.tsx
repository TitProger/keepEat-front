// src/components/Registration.tsx
import { useMemo, useState } from 'react';
import { api } from './lib/api';
import type { ApiError } from './lib/api';
import './auth.css';

type RegistrationResponse = {
    message?: string;
    email?: string;
};

type FieldErrors = {
    email?: string;
    password?: string;
};

const isValidEmail = (value: string): boolean => {
    const re = /\S+@\S+\.\S+/;
    return re.test(value.trim());
};

const hasLetter = (value: string): boolean => /[A-Za-zА-Яа-я]/.test(value);
const hasNumber = (value: string): boolean => /\d/.test(value);

const Registration: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<FieldErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [serverMessage, setServerMessage] = useState<string>('');
    const [isSuccess, setIsSuccess] = useState<boolean | null>(null);

    const isFormValid = useMemo(() => {
        // Кнопка активна, если email не пустой и пароль не короче 8 символов
        return email.trim().length > 0 && password.length >= 8;
    }, [email, password]);

    const validate = (): FieldErrors => {
        const nextErrors: FieldErrors = {};
        if (!email.trim()) {
            nextErrors.email = 'Введите email';
        } else if (!isValidEmail(email)) {
            nextErrors.email = 'Неверный формат email';
        }

        if (!password) {
            nextErrors.password = 'Введите пароль';
        } else if (password.length < 8) {
            nextErrors.password = 'Минимум 8 символов';
        } else if (!hasLetter(password) || !hasNumber(password)) {
            nextErrors.password = 'Пароль должен содержать буквы и цифры';
        }
        return nextErrors;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerMessage('');
        setIsSuccess(null);

        const nextErrors = validate();
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        try {
            setIsLoading(true);
            const response = await api.post<RegistrationResponse>('/auth/register', {
                email: email.trim(),
                password,
            });

            const message = response.data?.message ?? 'Регистрация прошла успешно';
            setServerMessage(message);
            setIsSuccess(true);
            setPassword('');
        } catch (error: any) {
            const data = (error?.response?.data ?? {}) as ApiError;
            const message = data.message || data.error || 'Не удалось зарегистрироваться';
            setServerMessage(message);
            setIsSuccess(false);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card" role="region" aria-label="Форма регистрации">
                <div className="auth-header">
                    <span className="auth-logo" aria-hidden>Y</span>
                    <h1 className="auth-title">Создайте аккаунт</h1>
                </div>
                <p className="auth-subtitle">Сканируйте продукты и выбирайте полезные альтернативы</p>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    <div className="form-field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            className={`input ${errors.email ? 'input-error' : ''}`}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            placeholder="you@example.com"
                        />
                        {errors.email && (
                            <div id="email-error" className="error-text">{errors.email}</div>
                        )}
                        {!errors.email && email.length > 0 && (
                            <div className="hint-text">✓ Email введен</div>
                        )}
                    </div>

                    <div className="form-field password-field">
                        <label htmlFor="password">Пароль</label>
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            className={`input ${errors.password ? 'input-error' : ''}`}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={errors.password ? 'password-error' : undefined}
                            placeholder="Минимум 8 символов"
                        />
                        <button
                            type="button"
                            className="toggle-visibility"
                            aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                            onClick={() => setShowPassword((s) => !s)}
                        >
                            {showPassword ? 'Скрыть' : 'Показать'}
                        </button>
                        <div className="hint-text">
                            {password.length}/8 символов {password.length >= 8 && '✓'}
                        </div>
                        {errors.password && (
                            <div id="password-error" className="error-text">{errors.password}</div>
                        )}
                    </div>

                    <button 
                        className="submit-btn" 
                        type="submit" 
                        disabled={!isFormValid || isLoading}
                        title={!isFormValid ? 'Заполните email и пароль (минимум 8 символов)' : ''}
                    >
                        {isLoading ? 'Отправка…' : 'Зарегистрироваться'}
                    </button>
                </form>

                {serverMessage && (
                    <div
                        className={`message ${isSuccess ? 'message-success' : 'message-error'}`}
                        role="status"
                        aria-live="polite"
                    >
                        {serverMessage}
                    </div>
                )}

                <div className="footer">
                    Нажимая «Зарегистрироваться», вы соглашаетесь с условиями сервиса.
                </div>
            </div>
        </div>
    );
};

export default Registration;