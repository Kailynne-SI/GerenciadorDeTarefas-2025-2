const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());


let tasks = [];
let docs = [];
let nextTaskId = 1;
let nextDocId = 1;


app.use('/', express.static(path.join(__dirname, '..', 'frontend')));


app.get('/api/tasks', (req, res) => res.json(tasks));
app.post('/api/tasks', (req, res) => {
  const { title, completed=false } = req.body;
  const task = { id: nextTaskId++, title: title || 'Untitled', completed };
  tasks.push(task);
  res.status(201).json(task);
});
app.put('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const t = tasks.find(x => x.id === id);
  if (!t) return res.status(404).json({ error: 'Not found' });
  Object.assign(t, req.body);
  res.json(t);
});
app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const prevLen = tasks.length;
  tasks = tasks.filter(x => x.id !== id);
  res.json({ ok: true, removed: prevLen - tasks.length });
});


app.get('/api/docs', (req, res) => res.json(docs));
app.post('/api/docs', (req, res) => {
  const { title, content='' } = req.body;
  const doc = { id: nextDocId++, title: title || 'Untitled', content };
  docs.push(doc);
  res.status(201).json(doc);
});
app.put('/api/docs/:id', (req, res) => {
  const id = Number(req.params.id);
  const d = docs.find(x => x.id === id);
  if (!d) return res.status(404).json({ error: 'Not found' });
  Object.assign(d, req.body);
  res.json(d);
});
app.delete('/api/docs/:id', (req, res) => {
  const id = Number(req.params.id);
  const prevLen = docs.length;
  docs = docs.filter(x => x.id !== id);
  res.json({ ok: true, removed: prevLen - docs.length });
});


app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
