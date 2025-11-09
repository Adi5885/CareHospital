# CareHospital API Integration Guide

## Backend API (Port 5000)

Base URL: `http://localhost:5000/api`

### Authentication Endpoints

- **POST** `/users/register` - Register new user
- **POST** `/users/login` - Login user
- **GET** `/users/profile` - Get user profile (requires auth)

### Doctor Endpoints

- **GET** `/doctors` - Get all doctors
- **GET** `/doctors/:id` - Get doctor by ID
- **PUT** `/doctors/:id/availability` - Toggle doctor availability (admin only)

### Appointment Endpoints

- **POST** `/appointments` - Create new appointment (requires auth)
- **GET** `/appointments/my-appointments` - Get user's appointments (requires auth)
- **GET** `/appointments/admin/all` - Get all appointments (admin only)
- **PUT** `/appointments/:id/status` - Update appointment status (admin only)

### Bed Endpoints

- **GET** `/beds` - Get all beds with stats
- **PUT** `/beds/:id/toggle` - Toggle bed status (admin only)

### Stats Endpoints

- **GET** `/stats/dashboard` - Get dashboard statistics

## Frontend Integration

### API Service Files

1. **`src/api/axios.js`** - Axios instance with base URL and auth interceptor
2. **`src/api/services.js`** - All API service functions organized by feature

### Usage Example

```javascript
import { doctorService } from '../api/services';
import { toast } from 'react-toastify';

// Fetch doctors
const fetchDoctors = async () => {
  try {
    const { data } = await doctorService.getAllDoctors();
    setDoctors(data);
  } catch (error) {
    toast.error('Failed to load doctors');
  }
};
```

### Authentication Flow

1. User logs in via `/login`
2. Backend returns JWT token and user data
3. Token stored in localStorage
4. Axios interceptor adds token to all requests
5. Protected routes check for token

### Components Updated

- ✅ **LoginPage.jsx** - Uses `authService.login()`
- ✅ **Doctors.jsx** - Uses `doctorService.getAllDoctors()`
- ✅ **AuthContext.jsx** - Manages auth state with API integration

### Next Steps

Update remaining components:
- Signup.jsx
- BookingModal.jsx
- MyAppointments.jsx
- AdminDashboard.jsx
- Beds.jsx
- SymptomChecker.jsx

## Environment Variables

Create `.env` file in frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Then update `src/api/axios.js`:

```javascript
baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
```

## Testing

1. Start backend: `cd backend && npm start`
2. Start frontend: `cd frontend && npm run dev`
3. Backend runs on: http://localhost:5000
4. Frontend runs on: http://localhost:5174
5. Test login, doctor listing, and appointments

## CORS Configuration

Backend already has CORS enabled in `server.js`:

```javascript
app.use(cors());
```

For production, configure specific origins:

```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com'
}));
```
