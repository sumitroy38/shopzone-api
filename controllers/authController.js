const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = (req, res) => {
  const { name, email, password } = req.body;
  const hashed = bcrypt.hashSync(password, 10);
  db.query('INSERT INTO users (name, email, password) VALUES (?,?,?)',
    [name, email, hashed],
    (err) => {
      if (err) return res.status(400).json({ message: 'Email already exists' });
      res.json({ message: 'Registered successfully' });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (!results.length) return res.status(401).json({ message: 'User not found' });
    const valid = bcrypt.compareSync(password, results[0].password);
    if (!valid) return res.status(401).json({ message: 'Invalid password' });
    const token = jwt.sign({ id: results[0].id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: results[0].id, name: results[0].name } });
  });
};