# Universal Web Scraper

A powerful full-stack web scraping application that allows users to extract data from any website and view it in a beautiful, organized tile format.

## Features

- 🚀 **Universal Scraping**: Works with any website
- 🔄 **Dual Strategy**: Automatically switches between fast (requests) and robust (Selenium) scraping methods
- 🎨 **Modern UI**: Beautiful, responsive React interface with dark theme
- 📊 **Structured Data**: Extracts headings, paragraphs, links, images, tables, lists, and metadata
- 🎯 **Smart Extraction**: Intelligent data parsing and organization
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🔒 **Anti-Detection**: User-agent rotation and browser automation techniques

## Tech Stack

### Backend
- **Python 3.x**
- **Flask**: Web framework
- **BeautifulSoup4**: HTML parsing
- **Selenium**: Dynamic content scraping
- **Requests**: HTTP requests

### Frontend
- **React**: UI framework
- **Vite**: Build tool
- **Axios**: HTTP client
- **Modern CSS**: Glassmorphism, gradients, animations

## Installation

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- Chrome browser (for Selenium)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file (optional):
```bash
cp .env.example .env
```

5. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Enter any website URL in the input field
3. Click "Scrape Website" button
4. View the extracted data organized in beautiful tiles

### Example URLs to Test
- `https://example.com`
- `https://news.ycombinator.com`
- `https://www.wikipedia.org`
- `https://www.appsruntheworld.com/customers-database/products/view/tally-erp/revenue/asc/10/1`

## API Documentation

### Health Check
```
GET /api/health
```

Response:
```json
{
  "status": "healthy",
  "message": "Web Scraper API is running"
}
```

### Scrape URL
```
POST /api/scrape
Content-Type: application/json

{
  "url": "https://example.com"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "url": "https://example.com",
    "title": "Example Domain",
    "metadata": {},
    "headings": [],
    "paragraphs": [],
    "links": [],
    "images": [],
    "tables": [],
    "lists": []
  }
}
```

## Project Structure

```
Scraper/
├── backend/
│   ├── app.py              # Flask application
│   ├── scraper.py          # Web scraping logic
│   ├── config.py           # Configuration settings
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── DataTiles.jsx      # Data display component
    │   │   └── DataTiles.css      # Component styles
    │   ├── App.jsx                # Main application
    │   ├── App.css                # App styles
    │   ├── index.css              # Global styles
    │   └── main.jsx               # Entry point
    ├── index.html
    └── package.json
```

## How It Works

1. **User Input**: User enters a URL in the frontend
2. **API Request**: Frontend sends POST request to Flask backend
3. **Scraping Strategy**:
   - First attempts fast scraping with `requests` + `BeautifulSoup`
   - Falls back to `Selenium` for JavaScript-heavy sites
4. **Data Extraction**: Parses HTML and extracts structured data
5. **Response**: Returns organized data to frontend
6. **Display**: Frontend renders data in beautiful, interactive tiles

## Configuration

Edit `backend/config.py` to customize:
- Request timeout
- User agents
- Selenium settings
- Maximum retries

## Troubleshooting

### Backend Issues
- **ChromeDriver errors**: Selenium will auto-download the correct driver
- **Import errors**: Ensure all dependencies are installed with `pip install -r requirements.txt`
- **Port conflicts**: Change the port in `config.py`

### Frontend Issues
- **CORS errors**: Ensure backend is running and CORS is enabled
- **Connection refused**: Check that backend is running on port 5000
- **Build errors**: Delete `node_modules` and run `npm install` again

## License

MIT License - feel free to use this project for any purpose.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
