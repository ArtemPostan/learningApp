import { useState } from 'react';
import { CounterMessage } from './CounterMessage';


export default function App() {

    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount(count + 1); 
    };

    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
            <h1>Мой первый проект</h1>
            <p>Текущее значение: {count}</p>
            <button onClick={handleClick}>Плюс 1</button>
            <CounterMessage currentCount={count} />

        </div>
    );
}