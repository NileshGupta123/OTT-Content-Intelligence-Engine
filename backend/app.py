from flask import Flask, jsonify, request
from flask_cors import CORS
import model
import clustering
import database
import genai


app = Flask(__name__)
CORS(app)

# Initialize DB
database.init_db()
database.seed_data()


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "Backend running",
        "message": "OTT Content Intelligence Engine API"
    })


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    result = model.predict_movie_success(data)
    return jsonify(result)


@app.route("/segments", methods=["GET"])
def segments():
    return jsonify(clustering.get_audience_segments())


@app.route("/analytics", methods=["GET"])
def analytics():
    return jsonify(database.get_analytics())


@app.route("/genai/chat", methods=["POST"])
def genai_chat():
    data = request.json
    user_message = data.get("message", "")
    reply = genai.genai_chat(user_message)
    return jsonify({"response": reply})



if __name__ == "__main__":
    app.run(debug=True)
