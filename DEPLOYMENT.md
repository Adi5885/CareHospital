# CareHospital Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend)

---

## 📦 Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

1. Update `.env.production` with your backend URL:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

2. Build locally to test:
```bash
cd frontend
npm run build
```

### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
npm install -g vercel
cd frontend
vercel
```

**Option B: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Set **Root Directory** to `frontend`
5. Framework Preset: **Vite**
6. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: `https://your-backend-url.onrender.com/api`
7. Click "Deploy"

---

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Backend

1. Make sure `.env` is in `.gitignore` (it already is)
2. Push your code to GitHub

### Step 2: Deploy to Render

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `carehospital-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Your secret key (generate a random string)
   - `PORT`: 5000
   - `NODE_ENV`: production

6. Click "Create Web Service"

### Step 3: Update CORS

After backend is deployed, update `backend/server.js`:

```javascript
app.use(cors({
  origin: ['https://your-frontend-url.vercel.app', 'http://localhost:5174'],
  credentials: true
}));
```

---

## 🗄️ Database Setup (MongoDB Atlas)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist IP: `0.0.0.0/0` (allow from anywhere)
5. Get connection string
6. Add to Render environment variables

---

## 🔄 Update Frontend with Backend URL

After backend is deployed:

1. Copy your Render backend URL (e.g., `https://carehospital-backend.onrender.com`)
2. Update Vercel environment variable:
   - `VITE_API_URL` = `https://carehospital-backend.onrender.com/api`
3. Redeploy frontend on Vercel

---

## ✅ Deployment Checklist

### Backend
- [ ] MongoDB Atlas cluster created
- [ ] Environment variables set on Render
- [ ] Backend deployed successfully
- [ ] Test API endpoint: `https://your-backend.onrender.com/`

### Frontend
- [ ] Environment variable `VITE_API_URL` set
- [ ] Frontend deployed to Vercel
- [ ] Test frontend loads
- [ ] Test API connection (login, fetch doctors)

---

## 🐛 Troubleshooting

### CORS Errors
Update `backend/server.js`:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5174',
  credentials: true
}));
```

### API Not Connecting
- Check `VITE_API_URL` in Vercel
- Verify backend is running on Render
- Check browser console for errors

### MongoDB Connection Failed
- Verify `MONGO_URI` in Render
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

---

## 📝 Alternative: Deploy Both on Render

You can deploy both frontend and backend on Render:

**Frontend (Static Site):**
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

**Backend (Web Service):**
- Same as above

---

## 🔐 Security Notes

1. Never commit `.env` files
2. Use strong `JWT_SECRET`
3. Enable MongoDB authentication
4. Use HTTPS only in production
5. Set proper CORS origins

---

## 📊 Monitoring

- **Render**: Check logs in dashboard
- **Vercel**: Check deployment logs
- **MongoDB Atlas**: Monitor database usage

---

## 💰 Cost

- **Vercel**: Free tier (hobby projects)
- **Render**: Free tier (sleeps after 15 min inactivity)
- **MongoDB Atlas**: Free tier (512MB storage)

**Note**: Free tier backend sleeps after inactivity. First request may take 30-60 seconds to wake up.

---

## 🚀 Quick Deploy Commands

```bash
# Frontend
cd frontend
vercel --prod

# Backend (push to GitHub, then deploy via Render dashboard)
git add .
git commit -m "Deploy backend"
git push origin main
```

---

Your CareHospital app will be live! 🎉
