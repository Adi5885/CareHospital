import Appointment from "../models/appointmentModel.js";
import Doctor from "../models/doctorModel.js";
import Bed from "../models/bedModel.js";

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    // Get total appointments count
    const totalAppointments = await Appointment.countDocuments();
    
    // Get total doctors count
    const totalDoctors = await Doctor.countDocuments();
    
    // Get beds data
    const beds = await Bed.find();
    const totalBeds = beds.length;
    const availableBeds = beds.filter(bed => bed.status === "available").length;
    const occupiedBeds = beds.filter(bed => bed.status === "occupied").length;
    
    // Get unique specializations count
    const specializations = await Doctor.distinct("specialization");
    const totalSpecializations = specializations.length;
    
    res.json({
      totalAppointments,
      totalDoctors,
      totalBeds,
      availableBeds,
      occupiedBeds,
      totalSpecializations
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
