# 🎬 OTT Content Intelligence Engine

A full-stack **Data Science & GenAI-powered web application** that predicts movie success, analyzes audience behavior, and provides AI-driven content strategy insights for OTT platforms.

---

## 🚀 Features

- 🎯 **Movie Success Prediction (ML)**
- 📊 **Content Performance Analytics**
- 👥 **Audience Segmentation (Clustering)**
- 🤖 **GenAI Content Strategy Assistant**
- 🌐 **Real-time Frontend ↔ Backend Integration**

---

## 🛠 Tech Stack

**Frontend**
- React (Vite)
- Tailwind CSS
- Axios

**Backend**
- Flask
- Python
- REST APIs

**Machine Learning**
- Predictive modeling
- Clustering & segmentation

**GenAI**
- Gemini-compatible LLM integration (API-based)

---

## 📸 Screenshots

### 🎯 Success Predictor
![Success Predictor](screenshots/predictor.png)

### 📊 Analytics Dashboard
![Analytics](screenshots/analytics.png)

### 👥 Audience Segments
![Segments](screenshots/segments.png)

### 🤖 GenAI Assistant
![GenAI](screenshots/genai.png)

---

## ⚙️ How It Works

1. User inputs movie parameters in the UI
2. Frontend sends data to Flask backend via REST APIs
3. ML model predicts success score and confidence
4. Analytics and clustering APIs return insights
5. GenAI assistant provides content recommendations

---

## ▶️ How to Run Locally

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
