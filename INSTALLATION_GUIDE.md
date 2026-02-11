# 🚀 Web Scraper - Local Installation Guide

Complete step-by-step guide to run this web scraper application on your local PC after downloading from GitHub.

---

## 📋 Prerequisites

Before you begin, make sure you have the following installed on your PC:

### 1. **Python** (version 3.8 or higher)
- Download from: https://www.python.org/downloads/
- ✅ During installation, **check "Add Python to PATH"**
- Verify installation:
  ```bash
  python --version
  ```

### 2. **Node.js** (version 16 or higher)
- Download from: https://nodejs.org/
- Choose the LTS (Long Term Support) version
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

### 3. **Git** (optional, for cloning)
- Download from: https://git-scm.com/downloads
- Or download the project as a ZIP file from GitHub

---

## 📥 Step 1: Download the Project

### Option A: Using Git
```bash
git clone https://github.com/TechiAkki963/ScrappyDoo.git
cd ScrappyDoo
```

### Option B: Download ZIP
1. Go to the GitHub repository
2. Click the green **"Code"** button
3. Select **"Download ZIP"**
4. Extract the ZIP file to your desired location
5. Open the extracted folder

---

## 🔧 Step 2: Backend Setup (Python)

### 1. Navigate to the backend folder
```bash
cd backend
```

### 2. Create a virtual environment (recommended)
**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Mac/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Python dependencies
```bash
pip install -r requirements.txt
```

> **Note:** This will install Flask, BeautifulSoup, Selenium, and other required packages.

### 4. (Optional) Create environment file
Create a `.env` file in the `backend` folder:
```
DEBUG=True
HOST=127.0.0.1
PORT=5000
```

---

## 🎨 Step 3: Frontend Setup (React)

### 1. Navigate to the frontend folder
Open a **new terminal/command prompt** and run:
```bash
cd frontend
```

### 2. Install Node.js dependencies
```bash
npm install
```

> **Note:** This will install React, Vite, Axios, and other required packages. This may take a few minutes.

---

## ▶️ Step 4: Running the Application

You need to run **both** the backend and frontend servers.

### Terminal 1: Start the Backend Server
```bash
cd backend
python app.py
```

✅ You should see:
```
* Running on http://127.0.0.1:5000
```

### Terminal 2: Start the Frontend Server
Open a **new terminal** and run:
```bash
cd frontend
npm run dev
```

✅ You should see:
```
Local: http://localhost:5173/
```

---

## 🌐 Step 5: Access the Application

1. Open your web browser
2. Go to: **http://localhost:5173**
3. You should see the Web Scraper interface!

---

## 🎯 Step 6: Using the Web Scraper

### Basic Usage:
1. Enter any website URL in the input field
2. Click **"Scrape Website"** button
3. Wait for the data to load
4. View the scraped data organized in tiles

### Features:
- **Preview JSON**: Click to view formatted JSON before downloading
- **Download CSV**: Export data with improved formatting
- **View Full Table**: Open tables in a new tab for better viewing
- **Copy to Clipboard**: Copy text content easily

### Example URLs to Try:
```
https://example.com
https://www.appsruntheworld.com/customers-database/products/view/tally-erp/revenue/asc/10/1
https://news.ycombinator.com
```

---

## 🛑 Stopping the Application

To stop the servers:
1. Go to each terminal window
2. Press **Ctrl + C**
3. Type `Y` if prompted

---

## 🔄 Running Again Later

Whenever you want to use the scraper:

### Quick Start (2 terminals):

**Terminal 1 - Backend:**
```bash
cd backend
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open: **http://localhost:5173**

---

## 🚀 Optional: Create Startup Scripts

### Windows (.bat file)

Create `start-scraper.bat` in the project root:
```batch
@echo off
echo Starting Web Scraper...
start cmd /k "cd backend && python app.py"
timeout /t 3
start cmd /k "cd frontend && npm run dev"
timeout /t 5
start http://localhost:5173
```

Double-click this file to start everything!

### Mac/Linux (.sh file)

Create `start-scraper.sh` in the project root:
```bash
#!/bin/bash
echo "Starting Web Scraper..."
cd backend && python app.py &
cd ../frontend && npm run dev &
sleep 5
open http://localhost:5173
```

Make it executable:
```bash
chmod +x start-scraper.sh
./start-scraper.sh
```

---

## ❓ Troubleshooting

### Issue: "Python not found"
- Reinstall Python and check "Add to PATH"
- Restart your terminal/command prompt

### Issue: "npm not found"
- Reinstall Node.js
- Restart your terminal/command prompt

### Issue: Port already in use
- Backend: Change port in `backend/config.py`
- Frontend: Change port in `frontend/vite.config.js`

### Issue: Module not found errors
- Backend: Run `pip install -r requirements.txt` again
- Frontend: Run `npm install` again

### Issue: Selenium/ChromeDriver errors
- The app will automatically download ChromeDriver
- Make sure Chrome browser is installed on your PC

### Issue: CORS errors
- Make sure both servers are running
- Check that backend is on port 5000 and frontend on 5173

---

## 📦 System Requirements

- **OS**: Windows 10/11, macOS, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Storage**: 500MB for dependencies
- **Internet**: Required only for scraping websites

---

## 🔒 Privacy & Security

- All scraping happens locally on your PC
- No data is sent to external servers
- Scraped data is stored only in your browser's memory
- Downloads are saved to your default Downloads folder

---

## 📚 Additional Resources

- **Full Documentation**: See `README.md`
- **API Documentation**: See `README.md` → API Endpoints section
- **Issues**: Report bugs on GitHub Issues page

---

## ✅ Success Checklist

- [ ] Python installed and in PATH
- [ ] Node.js installed and in PATH
- [ ] Project downloaded/cloned
- [ ] Backend dependencies installed (`pip install -r requirements.txt`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend server running (port 5000)
- [ ] Frontend server running (port 5173)
- [ ] Browser opened to http://localhost:5173
- [ ] Successfully scraped a test website

---

**🎉 Congratulations! Your web scraper is now running locally on your PC!**

For questions or issues, please refer to the main README.md or create an issue on GitHub.
