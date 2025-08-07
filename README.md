# 🌱 Ethical Consumer Bot

An AI-powered web application that helps users make ethical and halal-aware consumer decisions. The bot analyzes brands, products, and companies to provide insights about their ethical practices, Israel support status, and halal compliance.

## ✨ Features

- **🤖 AI-Powered Analysis**: Uses Google's Gemini AI for intelligent responses
- **🇮🇱 Israel Support Detection**: Clearly identifies brands that support Israel
- **🕌 Halal Awareness**: Provides halal compliance information
- **🎨 Beautiful UI**: Modern, responsive design with animated elements
- **📱 Mobile-Friendly**: Works perfectly on all devices
- **📋 Response History**: Keeps track of previous queries
- **📋 Copy-to-Clipboard**: Easy sharing of responses

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Google Gemini API key

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/ethical-consumer-bot.git
cd ethical-consumer-bot
```

### 2. Backend Setup
```bash
# Navigate to backend
cd api_project

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up your API key
# Create a .env file in api_project folder:
echo "GEMINI_API_KEY=your_api_key_here" > .env
```

### 3. Frontend Setup
```bash
# Navigate to frontend
cd api_frontend

# Install dependencies
npm install
```

### 4. Start the Application

#### Option A: Using Batch Files (Windows)
1. **Start Backend**: Double-click `api_project/start.bat`
2. **Start Frontend**: Open PowerShell and run:
   ```bash
   cd api_frontend
   npm run dev
   ```

#### Option B: Manual Commands
1. **Start Backend**:
   ```bash
   cd api_project
   python server.py
   ```
2. **Start Frontend** (in a new terminal):
   ```bash
   cd api_frontend
   npm run dev
   ```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8002

## 🔧 Configuration

### API Key Setup
1. Get a Google Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a `.env` file in the `api_project` folder:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

### Environment Variables
- `GEMINI_API_KEY`: Your Google Gemini API key (required)

## 📁 Project Structure

```
my-ethical-bot/
├── api_project/          # Backend (FastAPI)
│   ├── server.py         # Main server file
│   ├── ethical_bot.py    # AI bot logic
│   ├── requirements.txt  # Python dependencies
│   ├── start.bat        # Windows startup script
│   └── .env             # API key (create this)
├── api_frontend/         # Frontend (Next.js)
│   ├── app/
│   │   ├── page.js      # Main page
│   │   ├── page.module.css # Styles
│   │   └── layout.js    # Layout
│   ├── package.json     # Node dependencies
│   └── README.md        # Frontend docs
└── README.md            # This file
```

## 🎯 Usage Examples

Ask questions like:
- "Is Nestle ethical and does it support Israel?"
- "Does Coca-Cola support Israel?"
- "Is Nike ethical and halal?"
- "Does McDonald's support Israel?"
- "Is Starbucks ethical and halal?"

## 🛠️ Development

### Backend Development
```bash
cd api_project
python server.py
```

### Frontend Development
```bash
cd api_frontend
npm run dev
```

### Testing
```bash
# Test backend
cd api_project
python -c "import requests; print(requests.post('http://localhost:8002/generate', json={'user_prompt': 'test'}).json())"
```

## 🚀 Deployment

### Backend Deployment (Heroku)
1. Create `Procfile` in `api_project/`:
   ```
   web: uvicorn server:app --host 0.0.0.0 --port $PORT
   ```
2. Deploy to Heroku

### Frontend Deployment (Vercel)
1. Connect your GitHub repo to Vercel
2. Set build command: `npm run build`
3. Set output directory: `.next`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Gemini AI for the AI capabilities
- Next.js for the frontend framework
- FastAPI for the backend framework

## 📞 Support

If you encounter any issues:
1. Check that both backend and frontend are running
2. Verify your API key is correctly set
3. Check the browser console for errors
4. Open an issue on GitHub

---

**Made with ❤️ for ethical consumerism**
