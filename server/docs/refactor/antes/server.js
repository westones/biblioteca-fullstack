// VERSIÓN "ANTES" (punto 0.1) — código de un solo archivo con code smells a propósito.
// Esta es la versión de la que se partió; el código refactorizado está en /src.
// Sirve para las capturas "antes/después".

const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/biblioteca');

const Libro = mongoose.model('Libro', new mongoose.Schema({
  titulo: String,
  autor: String,
  genero: String,
  paginas: Number,
  disponible: Boolean
}));

// GET todos los libros
app.get('/libros', function (req, res) {
  console.log('pidiendo libros...');
  Libro.find({}, function (err, datos) {
    if (err) {
      console.log(err);
      res.send('error');
    } else {
      res.send(datos);
    }
  });
});

// GET un libro
app.get('/libros/:id', function (req, res) {
  console.log('buscando libro ' + req.params.id);
  Libro.findById(req.params.id, function (err, libro) {
    if (err) {
      console.log('error al buscar');
      res.send({ error: 'algo ha ido mal' });
    } else {
      if (libro) {
        res.json(libro);
      } else {
        res.status(404).send({ mensaje: 'no lo encuentro' });
      }
    }
  });
});

// POST crear libro
app.post('/libros', function (req, res) {
  console.log('creando libro');
  Libro.create(req.body, function (err, nuevo) {
    if (err) {
      console.log(err);
      res.status(400).send('mal');
    } else {
      console.log('libro creado!');
      res.status(201).send({ ok: true, datos: nuevo });
    }
  });
});

// PUT actualizar libro
app.put('/libros', function (req, res) {
  console.log('actualizando ' + req.body.id);
  Libro.findByIdAndUpdate(req.body.id, req.body, function (err, libro) {
    if (err) {
      console.log(err);
      res.send('error');
    } else {
      if (libro == null) {
        res.status(404).send('no existe');
      } else {
        res.json(libro);
      }
    }
  });
});

// DELETE borrar libro
app.delete('/libros/:id', function (req, res) {
  console.log('borrando ' + req.params.id);
  Libro.findByIdAndDelete(req.params.id, function (err, borrado) {
    if (err) {
      console.log(err);
      res.send('error');
    } else {
      res.send({ mensaje: 'borrado', dato: borrado });
    }
  });
});

// ruta rara de prueba
app.get('/hola', function (req, res) {
  console.log('hola!');
  res.send('hola mundo');
});

var puerto = 3000;
app.listen(puerto);
console.log('servidor en el ' + puerto);
