const express = require('express');
const { validateId, logger } = require('./middleware.js');

//crear un servidor basico con express que escuche en el puerto 3000
const app = express();
app.use(express.json());

// contador para generar IDs incrementales
let nextId = 4;

// crear un array de tareas de ejemplo:
const tareas = [
    { id: 1, titulo: 'Tarea 1', completada: false },
    { id: 2, titulo: 'Tarea 2', completada: true },
    { id: 3, titulo: 'Tarea 3', completada: false },
    { id: 4, titulo: 'Tarea 4', completada: true },
    { id: 5, titulo: 'Tarea 5', completada: true }
];

app.get('/', (req, res) => {
    res.send('Api de tareas!');
});

// crear una ruta GET para /tareas que retorne el array de tareas en formato json
app.get('/tareas', (req, res) => {
    res.json(tareas);
});

app.use(logger);

// Add global validation for /tareas/:id routes
app.use('/tareas/:id', validateId);

//crear ruta post /tareas que reciva del body y agregue al arreglo
app.post('/tareas', (req, res) => {
    const nuevaTarea = {
        id: nextId++,
        ...req.body
    };
    //evitar que se inserten tareas con titulo duplicado
    const exist = tareas.some(tarea => tarea.titulo === nuevaTarea.titulo);
    if (exist) {
        return res.status(400).json({ error: 'Ya existe una tarea con ese título' });
    }
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

//crear un ruta DELETE /tareas/:id que borre tareas
app.delete('/tareas/:id', (req, res) => {
    const { id } = req.params;
    const index = tareas.findIndex(t => t.id === id);
    tareas.splice(index, 1);
    res.status(204).send();
});

//crear ruta DELETE /tareas/completed que elimine con completada true. usa filter para contar cuantas se borraron
app.delete('/tareas/completed', (req, res) => {
    const tareasEliminadas = tareas.filter(t => t.completada);
    tareas = tareas.filter(t => !t.completada);
    res.json({ eliminadas: tareasEliminadas.length });
});

//crear ruta PUT /tareas/:id que actualice titulo y completada 
app.put('/tareas/:id', (req, res) => {
    const { id } = req.params;
    const { titulo, completada } = req.body;

    const tarea = tareas.find(t => t.id === id);
    
    // Actualizar los campos
    tarea.titulo = titulo !== undefined ? titulo : tarea.titulo;
    tarea.completada = completada !== undefined ? completada : tarea.completada;

    res.json(tarea);
});



app.put('/tareas/:id', validateId, (req, res) => {
    const { id } = req.params;
    const { titulo, completada } = req.body;

    const tarea = tareas.find(t => t.id === id);
    
    // Actualizar los campos
    tarea.titulo = titulo !== undefined ? titulo : tarea.titulo;
    tarea.completada = completada !== undefined ? completada : tarea.completada;

    res.json(tarea);
});

