const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const app = express();
const Task = require("./models/task");

// Middleware
app.use(cors());
app.use(express.json()); // pour analyser le corps des requêtes JSON

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/todoApp')
  .then(() => console.log('Connecté à la base de données MongoDB'))
  .catch((err) => console.log('Erreur de connexion à MongoDB:', err));

// Route pour récupérer toutes les tâches
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find(); // récupère les tâches depuis MongoDB
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la récupération des tâches' });
  }
});

// Route pour ajouter une tâche
app.post('/tasks', async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de l\'ajout de la tâche' });
  }
});

// Démarrer le serveur
app.listen(5000, () => {
  console.log('Serveur backend en cours d\'exécution sur le port 5000');
});
