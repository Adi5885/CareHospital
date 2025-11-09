import mongoose from "mongoose";

const BedSchema = new mongoose.Schema({
  bedNumber: { type: String, required: true, unique: true },
  ward: { type: String, required: true }, // "General", "ICU", "Private", etc.
  isOccupied: { type: Boolean, default: false },
  patientName: String,
  patientId: String,
  admissionDate: Date,
  dischargeDate: Date,
}, { timestamps: true });

const Bed = mongoose.model("Bed", BedSchema);
export default Bed;
