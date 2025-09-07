import mongoose from 'mongoose';

const ProviderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  baseRate: { type: Number, required: true }, // Base rate as a percentage
  coverage: { type: String, required: true },
  active: { type: Boolean, default: true },
}, { 
  timestamps: true 
});

export default mongoose.models.Provider || mongoose.model('Provider', ProviderSchema);