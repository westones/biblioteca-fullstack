import mongoose from 'mongoose';

const generos = ['novela', 'ensayo', 'poesía', 'teatro', 'infantil', 'ciencia ficción', 'fantasía', 'historia'];
const anioActual = new Date().getFullYear();

const libroSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
      minlength: [2, 'El título debe tener al menos 2 caracteres'],
      maxlength: [200, 'El título no puede superar los 200 caracteres'],
    },
    autor: {
      type: String,
      required: [true, 'El autor es obligatorio'],
      trim: true,
      minlength: [2, 'El autor debe tener al menos 2 caracteres'],
    },
    isbn: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
      match: [/^(?:\d{10}|\d{13})$/, 'El ISBN debe tener 10 o 13 dígitos'],
    },
    genero: {
      type: String,
      enum: { values: generos, message: '{VALUE} no es un género válido' },
    },
    anioPublicacion: {
      type: Number,
      min: [0, 'El año no puede ser negativo'],
      max: [anioActual, 'El año no puede ser futuro'],
    },
    paginas: { type: Number, min: [1, 'Un libro debe tener al menos una página'] },
    disponible: { type: Boolean, default: true },
    fechaAlta: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    // Evita que el campo interno __v aparezca en los listados
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const Libro = mongoose.model('Libro', libroSchema);
