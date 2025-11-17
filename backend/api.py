from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

# ⚠️ PUT YOUR API KEYS HERE
WEATHER_KEY = "5592e748fd79451d8ac175249251611"
WAQI_KEY = "647a52d3c4e3edcc57ab4b31f45ff954d7d019f0"

def get_coordinates(location):
    url = f"https://nominatim.openstreetmap.org/search?q={location}&format=json&limit=1"
    headers = {"User-Agent": "Mozilla/5.0"}
    data = requests.get(url, headers=headers).json()
    
    if len(data) == 0:
        return None
    
    return {
        "lat": data[0]["lat"],
        "lon": data[0]["lon"],
        "address": data[0]["display_name"]
    }

def get_weather(lat, lon):
    url = f"http://api.weatherapi.com/v1/current.json?key={WEATHER_KEY}&q={lat},{lon}"
    data = requests.get(url).json()
    
    return {
        "temp": data["current"]["temp_c"],
        "condition": data["current"]["condition"]["text"],
        "humidity": data["current"]["humidity"]
    }

def get_aqi(lat, lon):
    url = f"https://api.waqi.info/feed/geo:{lat};{lon}/?token={WAQI_KEY}"
    data = requests.get(url).json()
    
    aqi = data["data"]["aqi"]
    
    if aqi <= 50:
        category, advice = "Good", "Air is clean. Enjoy your day!"
    elif aqi <= 100:
        category, advice = "Moderate", "Okay outdoors. Avoid heavy exercise."
    elif aqi <= 150:
        category, advice = "Unhealthy for Sensitive Groups", "Asthma patients should limit outdoor time."
    elif aqi <= 200:
        category, advice = "Unhealthy", "Avoid staying outdoors for long."
    elif aqi <= 300:
        category, advice = "Severe", "Wear a mask. Air quality is very poor."
    else:
        category, advice = "Hazardous", "Stay indoors. Air is extremely unsafe."
    
    return {
        "station": data["data"]["city"]["name"],
        "aqi": aqi,
        "pm25": data["data"]["iaqi"].get("pm25", {}).get("v", "N/A"),
        "pm10": data["data"]["iaqi"].get("pm10", {}).get("v", "N/A"),
        "category": category,
        "advice": advice
    }

@app.route('/api/weather', methods=['POST'])
def get_weather_data():
    try:
        location = request.json.get('location')
        
        coords = get_coordinates(location)
        if not coords:
            return jsonify({"error": "Location not found"}), 404
        
        lat, lon = coords["lat"], coords["lon"]
        
        weather = get_weather(lat, lon)
        aqi_data = get_aqi(lat, lon)
        
        return jsonify({
            "location": {
                "input": location,
                "address": coords["address"],
                "lat": lat,
                "lon": lon
            },
            "weather": weather,
            "aqi": aqi_data
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)