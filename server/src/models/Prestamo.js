import mongoose from 'mongoose';

const prestamoSchema = new mongoose.Schema(
  {
    libro: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Libro',
      required: [true, 'El libro es obligatorio'],
      index: true,
    },
    socio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Socio',
      required: [true, 'El socio es obligatorio'],
      index: true,
    },
    fechaPrestamo: { type: Date, default: Date.now },
    fechaDevolucion: { type: Date },
    devuelto: { type: Boolean, default: false },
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

export const Prestamo = mongoose.model('Prestamo', prestamoSchema);
