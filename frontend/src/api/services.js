import API from './axios';

// Auth Services
export const authService = {
  register: (userData) => API.post('/users/register', userData),
  login: (credentials) => API.post('/users/login', credentials),
  getProfile: () => API.get('/users/profile'),
};

// Doctor Services
export const doctorService = {
  getAllDoctors: () => API.get('/doctors'),
  getDoctorById: (id) => API.get(`/doctors/${id}`),
  toggleAvailability: (id) => API.put(`/doctors/${id}/availability`),
};

// Appointment Services
export const appointmentService = {
  createAppointment: (appointmentData) => API.post('/appointments', appointmentData),
  getMyAppointments: () => API.get('/appointments/my-appointments'),
  getAllAppointments: () => API.get('/appointments/admin/all'),
  updateAppointmentStatus: (id, status) => API.put(`/appointments/${id}/status`, { status }),
};

// Bed Services
export const bedService = {
  getAllBeds: () => API.get('/beds'),
  toggleBedStatus: (id) => API.put(`/beds/${id}/toggle`),
};

// Stats Services
export const statsService = {
  getDashboardStats: () => API.get('/stats/dashboard'),
};
