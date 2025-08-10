// src/App.tsx
import './App.css';
import Registration from './auth.tsx';

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <h1>Приложение для регистрации</h1>
                <Registration />
            </header>
        </div>
    );
}

export default App;