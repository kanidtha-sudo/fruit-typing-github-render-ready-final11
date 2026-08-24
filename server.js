const path = require('path');
const fs = require('fs');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 10000;
const TEACHER_PIN = '2516'; // รหัสครู
const DATA_FILE = path.join(__dirname, 'records.json');

let records = [];
try {
  if (fs.existsSync(DATA_FILE)) records = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) || [];
} catch (e) {
  console.error('อ่าน records.json ไม่สำเร็จ:', e.message);
  records = [];
}

function saveRecords() {
  try { fs.writeFileSync(DATA_FILE, JSON.stringify(records, null, 2), 'utf8'); }
  catch (e) { console.error('บันทึกคะแนนไม่สำเร็จ:', e.message); }
}

const PUBLIC_DIR = path.join(__dirname, 'public');
const INDEX_FILE = path.join(PUBLIC_DIR, 'index.html');
app.use(express.static(PUBLIC_DIR, { index: false, etag: true, maxAge: '1h' }));

// Explicitly serve the game homepage from /public/index.html.
app.get('/', (req, res) => {
  res.sendFile(INDEX_FILE, err => {
    if (err && !res.headersSent) {
      console.error('ส่งหน้าเกมไม่สำเร็จ:', err.message);
      res.status(500).send('ไม่สามารถเปิด public/index.html ได้');
    }
  });
});

app.get('/health', (req,res) => res.json({ok:true, records:records.length}));

io.on('connection', socket => {
  socket.emit('recordsSnapshot', records);

  socket.on('teacherLogin', ({pin}, reply) => {
    const ok = String(pin || '') === String(TEACHER_PIN);
    socket.data.isTeacher = ok;
    if (ok) socket.emit('recordsSnapshot', records);
    if (typeof reply === 'function') reply(ok);
  });

  socket.on('submitRecord', record => {
    if (!record || !record.name || !record.dept) return;
    const clean = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`,
      dept: String(record.dept).slice(0,100),
      code: String(record.code || '').slice(0,2),
      no: String(record.no || '').slice(0,3),
      name: String(record.name).slice(0,120),
      score: Number(record.score) || 0,
      caught: Number(record.caught) || 0,
      lives: Number(record.lives) || 0,
      time: String(record.time || '').slice(0,80)
    };
    records.push(clean);
    saveRecords();
    io.emit('recordAdded', clean);
  });

  socket.on('clearRecords', () => {
    if (!socket.data.isTeacher) return;
    records = [];
    saveRecords();
    io.emit('recordsCleared');
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Fruit typing server running on port ${PORT}`);
  console.log(`Homepage: ${INDEX_FILE}`);
  console.log(`index.html exists: ${fs.existsSync(INDEX_FILE)}`);
});
