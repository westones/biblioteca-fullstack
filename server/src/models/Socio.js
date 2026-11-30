import mongoose from 'mongoose';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const tipos = ['estudiante', 'profesor', 'general'];

const socioSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
    apellidos: { type: String, trim: true },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [emailRegex, 'El email no tiene un formato válido'],
    },
    telefono: {
      type: String,
      trim: true,
      match: [/^\+?\d{9,15}$/, 'El teléfono debe tener entre 9 y 15 dígitos'],
    },
    fechaNacimiento: {
      type: Date,
      validate: {
        validator: (valor) => !valor || valor <= new Date(),
        message: 'La fecha de nacimiento no puede ser futura',
      },
    },
    tipo: {
      type: String,
      enum: { values: tipos, message: '{VALUE} no es un tipo válido' },
      default: 'general',
    },
    activo: { type: Boolean, default: true },
    codigoSocio: { type: String, unique: true, sparse: true },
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

// Hook pre-save: generamos un código de socio la primera vez
socioSchema.pre('save', function () {
  if (!this.codigoSocio) {
    this.codigoSocio = `SOC-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1000)}`;
  }
});

export const Socio = mongoose.model('Socio', socioSchema);
