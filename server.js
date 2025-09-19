const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'tasks.json');
const VALID_PRIORITIES = ['low', 'medium', 'high', 'urgent'];


async function readTasks() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}


async function writeTasks(tasks) {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}


app.get('/', (req, res) => {
  res.send({ status: "TaskFlow API is running" });
});


app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await readTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Unable to read tasks' });
  }
});


app.post('/api/tasks', async (req, res) => {
  const { title, description = '', priority } = req.body;

  if (!title || !priority) {
    return res.status(400).json({ error: 'title and priority are required' });
  }
  if (!VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: `priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
  }

  const newTask = {
    taskId: 'TASK-' + Date.now(),
    title,
    description,
    priority,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  try {
    const tasks = await readTasks();
    tasks.push(newTask);
    await writeTasks(tasks);
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: 'Unable to save task' });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:3000${PORT}`);
});