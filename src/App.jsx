import React, { useState } from 'react';
import styles from './components/App.module.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 style={{margin:0, color:'#718096'}}>Counter App</h2>
        
        <div className={styles.count}>{count}</div>
        
        <div className={styles.buttons}>
          <button className={styles.minus} onClick={() => setCount(count - 1)}>-</button>
          <button className={styles.reset} onClick={() => setCount(0)}>Reset</button>
          <button className={styles.plus} onClick={() => setCount(count + 1)}>+</button>
        </div>
      </div>
    </div>
  );
}
export default App;