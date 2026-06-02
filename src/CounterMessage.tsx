interface CounterMessageProps {
  currentCount: number; 
}




export function CounterMessage(props: CounterMessageProps) {
    return (
        <div style={{ marginTop: '15px', fontWeight: 'bold' }}>
            Переданное число: {props.currentCount}
        </div>
    );
}


