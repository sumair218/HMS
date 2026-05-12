from flask import Flask, jsonify, request, send_from_directory
import os
import json

# Initialize Flask app
# By setting static_folder to the current directory, it can serve your existing CSS/JS/Image files.
app = Flask(__name__, static_folder='.', static_url_path='')

DB_FILE = 'anime_db.json'

def load_db():
    if not os.path.exists(DB_FILE):
        with open(DB_FILE, 'w') as f:
            json.dump([], f)
    with open(DB_FILE, 'r') as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []

def save_db(data):
    with open(DB_FILE, 'w') as f:
        json.dump(data, f, indent=4)

# ============================================
# 1. Routes for serving your existing HTML pages
# ============================================

@app.route('/')
def home():
    """Serves the main index.html file"""
    return app.send_static_file('index.html')

@app.route('/portfolio')
def portfolio():
    """Serves the portfolio.html file"""
    return app.send_static_file('portfolio.html')

@app.route('/admin.html')
def admin_page():
    """Serves the admin page"""
    return app.send_static_file('admin.html')

# ============================================
# 2. API Routes for your Backend Logic
# ============================================

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    data = request.get_json()
    if not data:
        return jsonify({"status": "error", "message": "No data provided"}), 400
    
    username = data.get('username')
    password = data.get('password')
    
    if username == "admin@gmail.com" and password == "passwordAdmin123":
        return jsonify({"status": "success", "token": "dummy-admin-token"})
    
    return jsonify({"status": "error", "message": "Invalid credentials"}), 401

@app.route('/api/admin/animes', methods=['POST'])
def add_anime():
    # Simple token check
    auth_header = request.headers.get('Authorization')
    if auth_header != "Bearer dummy-admin-token":
        return jsonify({"status": "error", "message": "Unauthorized"}), 401
        
    data = request.get_json()
    if not data:
        return jsonify({"status": "error", "message": "No data provided"}), 400
        
    db = load_db()
    new_id = 1 if len(db) == 0 else max(a.get('id', 0) for a in db) + 1
    
    new_anime = {
        "id": new_id,
        "title": data.get('title', 'Unknown'),
        "image": data.get('image', 'https://via.placeholder.com/300x200?text=Anime'),
        "videoUrl": data.get('videoUrl', ''),
        "genre": data.get('genre', 'Unknown'),
        "synopsis": data.get('synopsis', 'No synopsis provided.'),
        "rating": data.get('rating', 0.0)
    }
    
    db.append(new_anime)
    save_db(db)
    
    return jsonify({"status": "success", "message": "Anime added successfully!", "anime": new_anime})

@app.route('/api/animes', methods=['GET'])
def get_animes():
    db = load_db()
    # Provide slightly structured data similar to what the frontend expects
    return jsonify(db)

@app.route('/api/hello', methods=['GET'])
def hello_api():
    """A simple GET API endpoint"""
    return jsonify({
        "status": "success",
        "message": "Hello from your new Flask Backend!"
    })

@app.route('/api/contact', methods=['POST'])
def handle_contact():
    """
    A simple POST API endpoint to handle form submissions.
    """
    data = request.get_json()
    if not data:
        return jsonify({"status": "error", "message": "No data provided"}), 400
    name = data.get('name', 'Guest')
    return jsonify({
        "status": "success",
        "message": f"Thank you {name}, your message was received."
    })


if __name__ == '__main__':
    # Run the Flask app
    print("Starting Flask server at http://localhost:5000")
    app.run(debug=True, port=5000)
