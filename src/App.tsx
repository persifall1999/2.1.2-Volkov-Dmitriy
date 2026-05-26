import { useState } from 'react';
import './App.css';

export default function App() {
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [obj, setObj] = useState({});

  const handleFieldAdd = () => {
    if (!key.trim()) return;
    setObj((prevObj) => ({
      ...prevObj,
      [key.trim()]: value,
    }));
    setKey('');
    setValue('');
  };

  return (
    <div className="container">
      <label>
        Название поля:{' '}
        <input value={key} onChange={(e) => setKey(e.target.value)}></input>
      </label>
      <label>
        Значения поля:{' '}
        <input value={value} onChange={(e) => setValue(e.target.value)}></input>
      </label>
      <button onClick={handleFieldAdd}>Создать поле в объекте</button>
      <p>Объект: {JSON.stringify(obj)}</p>
    </div>
  );
}
