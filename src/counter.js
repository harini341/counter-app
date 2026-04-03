import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);

  const increment = () => {
    setCount(count + 1);
    if (showWarning) setShowWarning(false);
  };

  const decrement = () => {
    if (count === 0) {
      setShowWarning(true);  // Show warning immediately when clicking decrement at 0
    } else {
      setCount(count - 1);
      if (count - 1 === 0) {
        setShowWarning(true);  // Show warning when reaching 0
      } else {
        setShowWarning(false);
      }
    }
  };

  const reset = () => {
    setCount(0);
    setShowWarning(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Counter Application</h1>
      
      <div style={styles.counterDisplay}>
        <span style={styles.counterValue}>{count}</span>
      </div>

      {showWarning && (
        <p style={styles.warningMessage}>⚠️ Minimum limit reached</p>
      )}

      <div style={styles.buttonGroup}>
        <button onClick={decrement} style={{...styles.button, ...styles.decrementButton}}>
          Decrement -
        </button>
        <button onClick={reset} style={{...styles.button, ...styles.resetButton}}>
          Reset
        </button>
        <button onClick={increment} style={{...styles.button, ...styles.incrementButton}}>
          Increment +
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    color: '#1a1a1a',
    fontSize: '2.5rem',
    marginBottom: '30px',
  },
  counterDisplay: {
    backgroundColor: 'white',
    padding: '40px 60px',
    borderRadius: '15px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    marginBottom: '20px',
  },
  counterValue: {
    fontSize: '5rem',
    fontWeight: 'bold',
    color: '#007bff',
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    marginTop: '20px',
  },
  button: {
    padding: '12px 24px',
    fontSize: '1.1rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  incrementButton: {
    backgroundColor: '#28a745',
    color: 'white',
  },
  decrementButton: {
    backgroundColor: '#dc3545',
    color: 'white',
  },
  resetButton: {
    backgroundColor: '#ffc107',
    color: '#1a1a1a',
  },
  warningMessage: {
    color: '#dc3545',
    fontSize: '1rem',
    marginTop: '15px',
    fontWeight: 'bold',
  },
};

export default Counter;