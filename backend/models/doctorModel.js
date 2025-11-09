import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  qualification: String,
  experience: Number, // years
  image: String,
  rating: { type: Number, default: 4.0 },
  consultationFee: Number,
  available: { type: Boolean, default: true },
  availableDays: [String], // ["Monday", "Tuesday", etc.]
  availableTime: String, // "9:00 AM - 5:00 PM"
  phone: String,
  email: String,
  about: String,
  patients: { type: Number, default: 0 },
}, { timestamps: true });

const Doctor = mongoose.model("Doctor", DoctorSchema);
export default Doctor;
