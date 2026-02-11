from flask import Flask, request, jsonify
from flask_cors import CORS
from scraper import WebScraper
from config import Config
import traceback

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

config = Config()
scraper = WebScraper()

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'message': 'Web Scraper API is running'}), 200

@app.route('/api/scrape', methods=['POST'])
def scrape_url():
    """
    Scrape a URL and return structured data
    
    Request body:
    {
        "url": "https://example.com"
    }
    
    Response:
    {
        "success": true,
        "data": { ... scraped data ... }
    }
    """
    try:
        # Get URL from request
        data = request.get_json()
        
        if not data or 'url' not in data:
            return jsonify({
                'success': False,
                'error': 'URL is required in request body'
            }), 400
        
        url = data['url'].strip()
        
        if not url:
            return jsonify({
                'success': False,
                'error': 'URL cannot be empty'
            }), 400
        
        # Validate URL format
        if not url.startswith(('http://', 'https://', 'www.')):
            return jsonify({
                'success': False,
                'error': 'Invalid URL format. URL must start with http://, https://, or www.'
            }), 400
        
        # Scrape the URL
        print(f"Scraping URL: {url}")
        scraped_data = scraper.scrape(url)
        
        return jsonify({
            'success': True,
            'data': scraped_data
        }), 200
        
    except Exception as e:
        print(f"Error scraping URL: {str(e)}")
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'success': False, 'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'success': False, 'error': 'Internal server error'}), 500

if __name__ == '__main__':
    print(f"Starting Flask server on {config.HOST}:{config.PORT}")
    print(f"Debug mode: {config.DEBUG}")
    app.run(host=config.HOST, port=config.PORT, debug=config.DEBUG)
