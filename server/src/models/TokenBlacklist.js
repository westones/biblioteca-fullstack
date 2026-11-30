import mongoose from 'mongoose';

const tokenBlacklistSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expireAfterSeconds: 0 },
    },
  },
  {
    timestamps: true,
  }
);

// Añade un token a la blacklist con expiración automática (TTL)
tokenBlacklistSchema.statics.add = async function (token, expiresInMs) {
  const expiresAt = new Date(Date.now() + expiresInMs);
  await this.create({ token, expiresAt });
};

// Verifica si un token está en la blacklist
tokenBlacklistSchema.statics.isBlacklisted = async function (token) {
  const doc = await this.findOne({ token }).select('_id').lean();
  return !!doc;
};

export const TokenBlacklist = mongoose.model('TokenBlacklist', tokenBlacklistSchema);