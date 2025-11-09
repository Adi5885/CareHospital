import Bed from "../models/bedModel.js";

export const getBeds = async (req, res) => {
  try {
    const beds = await Bed.find().sort({ bedNumber: 1 });
    const availableBeds = beds.filter(bed => !bed.isOccupied).length;
    const occupiedBeds = beds.filter(bed => bed.isOccupied).length;
    
    res.json({
      beds,
      total: beds.length,
      available: availableBeds,
      occupied: occupiedBeds
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBedById = async (req, res) => {
  try {
    const bed = await Bed.findById(req.params.id);
    if (!bed) return res.status(404).json({ message: "Bed not found" });
    res.json(bed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addBed = async (req, res) => {
  try {
    const newBed = new Bed(req.body);
    await newBed.save();
    res.status(201).json(newBed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBed = async (req, res) => {
  try {
    const updatedBed = await Bed.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedBed) return res.status(404).json({ message: "Bed not found" });
    res.json(updatedBed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Toggle bed occupancy status (Admin only)
export const toggleBedStatus = async (req, res) => {
  try {
    const bed = await Bed.findById(req.params.id);
    if (!bed) return res.status(404).json({ message: "Bed not found" });
    
    bed.isOccupied = !bed.isOccupied;
    
    // If marking as available, clear patient info
    if (!bed.isOccupied) {
      bed.patientName = null;
      bed.patientId = null;
      bed.admissionDate = null;
      bed.dischargeDate = null;
    }
    
    await bed.save();
    res.json(bed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
