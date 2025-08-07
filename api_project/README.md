# Ethical Consumer Bot Backend (FastAPI)

This folder contains the FastAPI backend for the Ethical Consumer Bot project. It exposes endpoints for generating ethical, halal, and social impact analyses of brands, companies, and products using Google's Gemini LLM.

---

## 🚀 How to Run

1. **Navigate to the backend folder:**
   ```sh
   cd api_project
   ```

2. **Create and activate a virtual environment (recommended):**
   ```sh
   python -m venv venv
   venv\Scripts\activate   # On Windows
   ```

3. **Install dependencies:**
   ```sh
   pip install -r requirements.txt
   ```

4. **Set your Gemini API key in a `.env` file:**
   Create a file named `.env` in this folder with the following content:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

5. **Start the server:**
   ```sh
   uvicorn server:app --reload --port 8002
   ```

---

## 🛠️ Endpoints

- `GET /`  
  Health check. Returns a simple message if the API is running.

- `POST /generate`  
  Takes a JSON payload like `{ "user_prompt": "brand, company, or product" }` and returns an ethical analysis.

---

## ⚠️ Notes

- **Do NOT commit your `.env` file or API key to a public repository.**  
  Make sure `.env` is listed in your `.gitignore`.
- The backend is configured to accept requests from `http://localhost:3000` (the frontend).

---

## 📚 Learn More

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Google Gemini API](https://aistudio.google.com/app/apikey)

---

**Enjoy using the Ethical
