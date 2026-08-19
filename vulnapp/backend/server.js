const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const { exec } = require('child_process');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'vulnapp',
});

// ------------------------------------------------------------
// VULNERABILIDAD #1: SQL Injection
// La query se arma concatenando strings directamente.
// Exploit: username = admin' -- 
// ------------------------------------------------------------
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  console.log('Ejecutando query:', query);

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message, query });
    }

    if (results.length > 0) {
      const user = results[0];
      return res.json({
        success: true,
        message: results.length > 1 || password !== user.password
          ? '🎉 ¡Me hackeaste! Bypasseaste el login con SQL Injection 🎉'
          : 'Login exitoso',
        user: { id: user.id, username: user.username, is_admin: user.is_admin },
      });
    }
    return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
  });
});

// ------------------------------------------------------------
// VULNERABILIDAD #2: Command Injection (el "endpoint malo")
// Ejecuta el input del usuario directamente en una shell del sistema.
// Exploit: 8.8.8.8; cat /etc/passwd
// ------------------------------------------------------------
app.post('/api/ping', (req, res) => {
  const { host } = req.body;
  exec(`ping -c 1 ${host}`, (err, stdout, stderr) => {
    const output = stdout || stderr || (err ? err.message : '');
    const hacked = output.includes('root:') || (stderr && stderr.includes('root:'));
    res.json({
      output,
      message: hacked ? '🎉 ¡Me hackeaste! Ejecutaste comandos del sistema 🎉' : undefined,
    });
  });
});

app.get('/', (req, res) => {
  res.json({ message: 'VulnApp backend corriendo. Busca las vulnerabilidades 🐛' });
});

app.listen(4000, () => {
  console.log('Backend vulnerable corriendo en http://localhost:4000');
});
