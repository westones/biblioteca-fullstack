import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'El username es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true,
      minlength: [3, 'El username debe tener al menos 3 caracteres'],
      maxlength: [30, 'El username no puede superar los 30 caracteres'],
      match: [/^[a-z0-9_]+$/, 'El username solo admite minúsculas, números y guion bajo'],
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s<>"']+@[^\s<>"']+\.[^\s<>"']{2,}$/, 'El email no tiene un formato válido'],
    },
    password: {
      type: String,
      required: [true, 'La contraseña es obligatoria'],
      minlength: [8, 'La contraseña debe tener al menos 8 caracteres'],
      select: false,
      validate: {
        validator: (valor) => /[A-Z]/.test(valor) && /[a-z]/.test(valor) && /\d/.test(valor),
        message: 'La contraseña debe tener al menos una mayúscula, una minúscula y un número',
      },
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    activo: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    // Nunca devolvemos el password ni el campo interno __v
    toJSON: {
      transform(doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Cifra la contraseña antes de guardar (solo si ha cambiado)
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compara una contraseña en texto plano con la cifrada
userSchema.methods.compararPassword = function (password) {
  return bcrypt.compare(password, this.password);
};

export const User = mongoose.model('User', userSchema);
