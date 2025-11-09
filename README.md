<<<<<<< HEAD
# 🏥 CareHospital - Hospital Management System

A comprehensive **Hospital Management System** built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js).  
Features include doctor appointments, bed availability tracking, AI symptom checker, and role-based admin controls.

---

## ✨ Features

### 🎯 Core Features
- **Doctor Management** - Browse doctors by specialization, view profiles, and book appointments
- **Bed Availability** - Real-time bed tracking with admin controls for availability status
- **Appointment Booking** - Secure appointment booking with payment integration
- **AI Symptom Checker** - Smart symptom analysis for doctor recommendations
- **Role-Based Access** - Admin and User roles with different permissions
- **Real-Time Data** - All statistics and data fetched from MongoDB database

### �‍⚕️ For Users
- Browse doctors by specialization
- Book appointments online
- View appointment history
- Check bed availability
- AI-powered symptom checker
- Emergency contact button

### 👨‍💼 For Admins
- Manage doctor availability
- Control bed occupancy status
- View all appointments
- Update appointment statuses
- Real-time dashboard statistics

---

## 📦 Tech Stack

### 🌐 Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

### ⚙️ Backend
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

### 🗄️ Database
![MongoDB](https://img.shields.io/badge/MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (LTS version)
- MongoDB Atlas account
- Git

### 1️⃣ Clone Repository
```bash
git clone <your-repo-url>
cd CareHospital
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

**Create `.env` file in backend folder:**
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

**Start Backend:**
```bash
npm start
```
✅ Backend runs on: `http://localhost:5000`

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
```

**Start Frontend:**
```bash
npm run dev
```
✅ Frontend runs on: `http://localhost:5173`

---

## 📁 Project Structure

```
CareHospital/
├── backend/
│   ├── models/              # Database schemas
│   │   ├── doctorModel.js
│   │   ├── appointmentModel.js
│   │   ├── bedModel.js
│   │   └── userModel.js
│   ├── controllers/         # Business logic
│   │   ├── doctorController.js
│   │   ├── appointmentController.js
│   │   ├── bedController.js
│   │   └── statsController.js
│   ├── routes/              # API endpoints
│   ├── middleware/          # Auth middleware
│   ├── config/              # Database config
│   └── server.js            # Main server file
│
└── frontend/
    ├── src/
    │   ├── components/      # React components
    │   │   ├── Home.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Doctors.jsx
    │   │   ├── Beds.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── BookingModal.jsx
    │   │   └── SymptomChecker.jsx
    │   ├── context/         # Auth context
    │   ├── App.jsx
    │   └── index.css
    └── package.json
```

---

## 🔐 Authentication

- **JWT-based authentication** for secure login
- **Role-based access control** (Admin/User)
- **Protected routes** for admin features
- **Token stored in localStorage**

### Default Admin Credentials
Create admin account by running seed script or register manually with admin role.

---

## 🌐 API Endpoints

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get single doctor
- `PUT /api/doctors/:id/availability` - Toggle availability (Admin)

### Appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/my-appointments` - User's appointments
- `GET /api/appointments/admin/all` - All appointments (Admin)
- `PUT /api/appointments/:id/status` - Update status (Admin)

### Beds
- `GET /api/beds` - Get all beds with stats
- `PUT /api/beds/:id/toggle` - Toggle bed status (Admin)

### Stats
- `GET /api/stats/dashboard` - Get real-time statistics

### Auth
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

---

## 🎨 Key Features Explained

### 1. Real-Time Data
All data is fetched from MongoDB - no fake/hardcoded data. Admin changes reflect immediately on the homepage.

### 2. Admin Dashboard
Admins can:
- Toggle doctor availability
- Manage bed occupancy
- Update appointment statuses
- View real-time statistics

### 3. AI Symptom Checker
Users can input symptoms and get doctor recommendations based on specialization matching.

### 4. Responsive Design
Modern, mobile-friendly UI with Tailwind CSS and gradient color schemes.

---

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import repository to Vercel
3. Set root directory to `frontend`
4. Add environment variable: `VITE_API_URL`
5. Deploy

### Backend (Render/Railway)
1. Push code to GitHub
2. Import repository
3. Set root directory to `backend`
4. Add environment variables (MONGO_URI, JWT_SECRET)
5. Deploy

---

## 📸 Screenshots

### Homepage
Modern landing page with carousel, features, and doctor listings

### Doctor Booking
Browse doctors, view profiles, and book appointments

### Admin Dashboard
Manage doctors, beds, and appointments with real-time stats

### Bed Management
Track and control bed availability in real-time

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

Built with ❤️ using MERN Stack

---

## 🔮 Future Enhancements

- [ ] Email notifications for appointments
- [ ] SMS alerts for emergencies
- [ ] Patient medical records
- [ ] Prescription management
- [ ] Lab test integration
- [ ] Video consultation feature
- [ ] Multi-language support

---

**⭐ If you like this project, please give it a star!**
=======
# CodeArena Platform

An online coding platform similar to LeetCode and HackerRank, built with Node.js/Express backend and vanilla JavaScript frontend.

## 🚀 Live Demo
Visit: [https://codearena.vercel.app](https://codearena.vercel.app)

## 🛠️ Technology Stack
- **Backend**: Node.js + Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Tailwind CSS
- **Code Editor**: Monaco Editor (VS Code editor)
- **Icons**: Font Awesome
- **Deployment**: Vercel-optimized

## ✨ Features
- 🧩 **Problem Solving**: Curated coding challenges with multiple difficulty levels
- 💻 **Code Editor**: Monaco Editor with multi-language support
- 🏆 **Contests**: Timed coding competitions with leaderboards
- 📊 **Analytics**: Progress tracking and performance metrics
- 🎯 **Categories**: Arrays, Strings, Trees, Dynamic Programming, etc.

## 🏗️ Project Structure
```
codearina/
├── api/
│   └── server.js          # Express backend with API routes
├── public/                # Frontend static files
│   ├── index.html         # Main platform interface
│   ├── dashboard.html     # User dashboard
│   ├── login.html         # Authentication
│   └── ...
├── package.json           # Dependencies and scripts
├── vercel.json           # Deployment configuration
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
1. Clone the repository:
```bash
git clone https://github.com/Adi5885/codearena-platform.git
cd codearena-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## 📦 Available Scripts
- `npm start` - Start the production server
- `npm run dev` - Start the development server

## 🌐 Deployment
This project is optimized for Vercel deployment:

1. Push to GitHub
2. Connect your GitHub repo to Vercel
3. Deploy automatically

## 🎮 How to Use
1. **Browse Problems**: Explore coding challenges by difficulty and category
2. **Code Editor**: Write and test solutions in real-time
3. **Submit Solutions**: Get instant feedback and performance metrics
4. **Join Contests**: Participate in timed coding competitions
5. **Track Progress**: Monitor your coding journey and achievements

## 🤝 Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author
**Adi5885**
- GitHub: [@Adi5885](https://github.com/Adi5885)

## 🙏 Acknowledgments
- Monaco Editor for the amazing code editor
- Tailwind CSS for the beautiful styling
- Font Awesome for the icons

---
⭐ Star this repository if you found it helpful!
>>>>>>> a3a576edf547ceb3eb5abf110559ff95f94e3e75
