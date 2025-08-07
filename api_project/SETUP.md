# Ethical Bot API Setup Guide

## Backend Setup

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Configure API Key
The API key is currently hardcoded in `ethical_bot.py`. For production, consider using environment variables:

```bash
# Create a .env file
echo "GEMINI_API_KEY=your_api_key_here" > .env
```

### 3. Start the Backend Server
```bash
python main.py
# or
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The server will be available at: http://localhost:8000

### 4. Test the API
- Health check: `GET http://localhost:8000/`
- Generate response: `POST http://localhost:8000/generate`

## Frontend Setup

### 1. Install Dependencies
```bash
cd ../api_frontend
npm install
```

### 2. Start the Frontend
```bash
npm run dev
```

The frontend will be available at: http://localhost:3000

## Environment Variables (Optional)

For production deployment, consider these environment variables:

```bash
# Backend
GEMINI_API_KEY=your_gemini_api_key
HOST=0.0.0.0
PORT=8000

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## CORS Configuration

The backend is already configured to allow requests from `http://localhost:3000`. If you need to add more origins, modify the CORS middleware in `main.py`. 