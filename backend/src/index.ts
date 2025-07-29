import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import multer from 'multer';
import fs from 'fs';

const app = express();
const PORT = 4000;
const JWT_SECRET = 'supersecretkey'; // Change this in production

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// SQLite setup
const dbPath = path.join(__dirname, 'gym.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to connect to database:', err);
  } else {
    console.log('Connected to SQLite database.');
  }
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    mobile TEXT,
    address TEXT,
    date TEXT,
    membership TEXT,
    photo TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    date TEXT NOT NULL,
    description TEXT,
    FOREIGN KEY(member_id) REFERENCES members(id)
  )`);

  // Seed admin if not exists
  db.get('SELECT * FROM admin WHERE email = ?', ['admin@gym.com'], (err, row) => {
    if (!row) {
      const hash = bcrypt.hashSync('admin123', 10);
      db.run('INSERT INTO admin (email, password) VALUES (?, ?)', ['admin@gym.com', hash]);
      console.log('Seeded default admin: admin@gym.com / admin123');
    }
  });

  // Seed a virtual member if none exists
  db.get('SELECT * FROM members WHERE name = ?', ['Virtual Member'], (err, row) => {
    if (!row) {
      db.run('INSERT INTO members (name, mobile, address, date, membership, photo) VALUES (?, ?, ?, ?, ?, ?)',
        ['Virtual Member', '0000000000', 'Virtual Address', '2024-01-01', '1 Month Membership', null]);
      console.log('Seeded virtual member.');
    }
  });
});

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req: any, file: any, cb: any) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
    cb(null, uploadPath);
  },
  filename: (req: any, file: any, cb: any) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Login endpoint
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.get('SELECT * FROM admin WHERE email = ?', [email], (err, user: { id: number; email: string; password: string } | undefined) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  });
});

// Add new member endpoint
app.post('/members', upload.single('photo'), (req, res) => {
  const { name, mobile, address, date, membership } = req.body;
  const photo = (req as any).file ? (req as any).file.filename : null;
  db.run(
    'INSERT INTO members (name, mobile, address, date, membership, photo) VALUES (?, ?, ?, ?, ?, ?)',
    [name, mobile, address, date, membership, photo],
    function (err) {
      if (err) return res.status(500).json({ message: 'DB error' });
      res.json({ id: this.lastID, name, mobile, address, date, membership, photo });
    }
  );
});

// Update member endpoint
app.put('/members/:id', upload.single('photo'), (req, res) => {
  const { name, mobile, address, date, membership } = req.body;
  const id = req.params.id;
  let photo = null;
  if ((req as any).file) {
    photo = (req as any).file.filename;
  }
  // If photo is provided, update it; otherwise, keep the old one
  db.get('SELECT photo FROM members WHERE id = ?', [id], (err, row: { photo?: string } | undefined) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    const newPhoto = photo || (row ? row.photo : null);
    db.run(
      'UPDATE members SET name=?, mobile=?, address=?, date=?, membership=?, photo=? WHERE id=?',
      [name, mobile, address, date, membership, newPhoto, id],
      function (err) {
        if (err) return res.status(500).json({ message: 'DB error' });
        res.json({ id, name, mobile, address, date, membership, photo: newPhoto });
      }
    );
  });
});

// Delete member endpoint
app.delete('/members/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT photo FROM members WHERE id = ?', [id], (err, row: { photo?: string } | undefined) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (row && row.photo) {
      const photoPath = path.join(__dirname, '../uploads', row.photo);
      if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
    }
    db.run('DELETE FROM members WHERE id = ?', [id], function (err) {
      if (err) return res.status(500).json({ message: 'DB error' });
      res.json({ success: true });
    });
  });
});

// Get all members endpoint
app.get('/members', (req, res) => {
  db.all('SELECT * FROM members', (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(rows);
  });
});

// Get payment history for a member
app.get('/members/:id/payments', (req, res) => {
  const memberId = req.params.id;
  db.all('SELECT * FROM payments WHERE member_id = ? ORDER BY date DESC', [memberId], (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(rows);
  });
});

// Add a payment for a member
app.post('/members/:id/payments', (req, res) => {
  const memberId = req.params.id;
  const { amount, date, description } = req.body;
  db.run(
    'INSERT INTO payments (member_id, amount, date, description) VALUES (?, ?, ?, ?)',
    [memberId, amount, date, description],
    function (err) {
      if (err) return res.status(500).json({ message: 'DB error' });
      res.json({ id: this.lastID, member_id: memberId, amount, date, description });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
}); 