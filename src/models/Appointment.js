// path: src/models/Appointment.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    date: String,
    timeSlot: String,
    status: { type: String, default: 'PENDING' },
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export default mongoose.models.Appointment || mongoose.model('Appointment', schema);