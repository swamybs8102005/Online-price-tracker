from flask import Flask, request, jsonify ,url_for
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup

app = Flask(__name__)
CORS(app)  # Allow frontend to call this API

@app.route('/price' ,methods=['POST'])
def get_price():
    data = request.get_json()
    url=data.get('query')
    headers = {
        'User-Agent': 'Mozilla/5.0'
    }
    print(url)
    try:
        response = requests.get(url, headers=headers)
        soup = BeautifulSoup(response.text, 'html.parser')

        # Sample scraper: Amazon India
        title = soup.find(id='productTitle')
        price = soup.find('span', {'class': 'a-price-whole'})

        return jsonify({
            'title': title.get_text(strip=True) if title else "N/A",
            'price': price.get_text(strip=True) if price else "N/A"
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
