import { useState } from 'react';

const API = 'http://localhost:4000';

function LoginSection() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    setResult(await res.json());
  };

  return (
    <div className="card">
      <h2>🔐 Login</h2>
      <form onSubmit={submit}>
        <label>Usuario</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
        <label>Contraseña</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Entrar</button>
      </form>
      {result && (
        <>
          <div className="result">{JSON.stringify(result, null, 2)}</div>
          {result.message && result.message.includes('🎉') && <div className="win">{result.message}</div>}
        </>
      )}
    </div>
  );
}

function PingSection() {
  const [host, setHost] = useState('8.8.8.8');
  const [output, setOutput] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/api/ping`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ host }),
    });
    setOutput(await res.json());
  };

  return (
    <div className="card">
      <h2>Herramienta de red (ping)</h2>
      <form onSubmit={submit}>
        <input value={host} onChange={(e) => setHost(e.target.value)} />
        <button type="submit">Ping</button>
      </form>
      {output && (
        <>
          <div className="result">{output.output}</div>
          {output.message && <div className="win">{output.message}</div>}
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>App super segura inhackeable por laura ni nadie mas anonima me la pela!</h1>
      <p>Aplicación intencionalmente vulnerable. ¡Encuentra las fallas!</p>
      <LoginSection />
      <PingSection />
    </div>
  );
}
