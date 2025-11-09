const api = path => `/api${path}`;

async function fetchJSON(url, opts) {
  const res = await fetch(url, Object.assign({headers:{'Content-Type':'application/json'}}, opts));
  return res.json();
}


const tasksList = document.getElementById('tasksList');
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');

taskForm.addEventListener('submit', async e => {
  e.preventDefault();
  await fetchJSON(api('/tasks'), {
    method:'POST',
    body: JSON.stringify({ title: taskInput.value })
  });
  taskInput.value = '';
  loadTasks();
});

async function loadTasks() {
  const tasks = await fetchJSON(api('/tasks'));
  tasksList.innerHTML = '';

  tasks.forEach(t => {
    const li = document.createElement('li');

    li.innerHTML = `
      <span style="text-decoration: ${t.completed ? 'line-through' : 'none'};">
        ${t.title} <span class="small">#${t.id}</span>
      </span>
      <span>
        <button onclick="toggleTask(${t.id})">
          ${t.completed ? 'Reabrir' : 'Concluir'}
        </button>
        <button onclick="deleteTask(${t.id})">Excluir</button>
      </span>
    `;

    tasksList.appendChild(li);
  });
}

window.toggleTask = async id => {
  const tasks = await fetchJSON(api('/tasks'));
  const t = tasks.find(x => x.id === id);

  if (!t) return;

  await fetchJSON(api(`/tasks/${id}`), {
    method: 'PUT',
    body: JSON.stringify({ completed: !t.completed })
  });

  loadTasks();
};

window.deleteTask = async id => {
  await fetchJSON(api(`/tasks/${id}`), { method:'DELETE' });
  loadTasks();
};


const docsList = document.getElementById('docsList');
const docForm = document.getElementById('docForm');
const docTitle = document.getElementById('docTitle');
const docContent = document.getElementById('docContent');

docForm.addEventListener('submit', async e => {
  e.preventDefault();
  await fetchJSON(api('/docs'), { method:'POST', body: JSON.stringify({ title: docTitle.value, content: docContent.value }) });
  docTitle.value = '';
  docContent.value = '';
  loadDocs();
});

async function loadDocs(){
  const docs = await fetchJSON(api('/docs'));
  docsList.innerHTML = '';
  docs.forEach(d => {
    const li = document.createElement('li');
    li.innerHTML = `<div>
        <strong>${d.title}</strong> <span class="small">#${d.id}</span>
        <div class="small">${(d.content||'').slice(0,80)}</div>
      </div>
      <div>
        <button onclick="editDoc(${d.id})">Editar</button>
        <button onclick="deleteDoc(${d.id})">Excluir</button>
      </div>`;
    docsList.appendChild(li);
  });
}

window.editDoc = async id => {
  const docs = await fetchJSON(api('/docs'));
  const d = docs.find(x => x.id === id);
  if (!d) return alert('Documento não encontrado');
  const newTitle = prompt('Novo título', d.title);
  const newContent = prompt('Novo conteúdo', d.content);
  if (newTitle != null) {
    await fetchJSON(api(`/docs/${id}`), { method:'PUT', body: JSON.stringify({ title: newTitle, content: newContent }) });
    loadDocs();
  }
};

window.deleteDoc = async id => {
  await fetchJSON(api(`/docs/${id}`), { method:'DELETE' });
  loadDocs();
};


loadTasks();
loadDocs();
