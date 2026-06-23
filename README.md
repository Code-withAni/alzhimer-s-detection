# Alzheimer's Disease Detection using Deep Learning

A modern full-stack application for Alzheimer's disease stage detection from MRI brain scans using deep learning. The React frontend communicates with a Flask API backend that runs inference using a TensorFlow 1.x frozen graph model.

## Architecture

```
React Frontend (Vite + Tailwind CSS)
        |
        | HTTP / JSON
        |
Flask API Backend (Modular)
        |
TensorFlow Frozen Graph (.pb)
        |
  Prediction Response
```

## Project Structure

```
Code/
├── backend/                    # Flask API backend
│   ├── app.py                  # Flask entry point
│   ├── config.py               # Configuration settings
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example            # Environment variables template
│   ├── routes/
│   │   ├── predict.py          # POST /predict endpoint
│   │   └── health.py           # GET /health endpoint
│   ├── services/
│   │   └── prediction_service.py  # Prediction orchestration
│   ├── inference/
│   │   └── tf_inference.py     # TensorFlow frozen graph inference
│   ├── utils/
│   │   ├── file_utils.py       # File validation & sanitization
│   │   └── descriptions.py     # Disease stage descriptions
│   └── uploads/                # Temporary file storage (gitignored)
├── frontend/                   # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Navbar, Footer
│   │   │   ├── detection/      # ImageUploader, PredictionResult, LoadingSpinner
│   │   │   └── ui/             # Toast, ErrorAlert
│   │   ├── pages/              # Home, Detection, AboutAlzheimers, AboutProject, Team
│   │   ├── services/           # API client (Axios)
│   │   ├── hooks/              # usePredictionHistory (localStorage)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── retrained_graph.pb          # TensorFlow frozen graph model (PRESERVED)
├── retrained_labels.txt         # Model labels (PRESERVED)
├── label_image.py              # Original inference script (kept for reference)
├── app.py                      # Original Flask app (deprecated)
├── templates/                  # Flask HTML templates (deprecated)
└── static/                     # Old static assets (deprecated)
```

## Backend Setup

### Prerequisites
- Python 3.7+ (TensorFlow 1.15 requires Python ≤ 3.7)
- pip

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. (Optional) Copy environment file:
   ```bash
   copy .env.example .env
   ```

### Running the Backend

From the `backend/` directory:

```bash
python app.py
```

The API server starts at http://localhost:5000.

### API Endpoints

#### POST /predict
Upload an MRI scan for analysis.

**Request:** Multipart form-data with `file` field containing the image.

**Response:**
```json
{
    "prediction": "Mild Demented",
    "confidence": 94.25,
    "description": "Stage description..."
}
```

#### GET /health
Health check endpoint.

**Response:**
```json
{
    "status": "healthy"
}
```

## Frontend Setup

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Frontend

From the `frontend/` directory:

```bash
npm run dev
```

The Vite dev server starts at http://localhost:5173.

### Building for Production

```bash
npm run build
```

Output will be in the `frontend/dist/` directory.

## Running Both Applications

### Development Mode

**Terminal 1 (Backend):**
```bash
cd backend
python app.py
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Open http://localhost:5173 in your browser.

### Production Mode

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Serve the built files from the Flask backend (add static file serving to `app.py`), or use Nginx/Apache as a reverse proxy.

## API Endpoints Reference

| Method | Endpoint   | Description              |
|--------|-----------|--------------------------|
| POST   | /predict  | Upload and analyze MRI   |
| GET    | /health   | Health check             |

## Supported Image Formats

- PNG (.png)
- JPEG (.jpg, .jpeg)
- BMP (.bmp)
- GIF (.gif)

Maximum file size: 16MB

## Supported Classes

| Class                | Description                                         |
|----------------------|-----------------------------------------------------|
| Non Demented         | No significant cognitive decline                    |
| Very Mild Demented   | Early phase with subtle symptoms                    |
| Mild Demented        | Noticeable cognitive impairment                     |
| Moderate Demented    | Significant cognitive decline                       |

## Migration Guide: Flask Templates → React Frontend

### What Changed

1. **Backend**: The Flask app was refactored from a single `app.py` with template rendering to a modular API that returns JSON responses. The prediction logic is preserved exactly.

2. **Frontend**: Flask HTML templates (`templates/`) and static assets (`static/`) are replaced by a React SPA built with Vite and Tailwind CSS.

### Old vs New File Mapping

| Old                        | New                              |
|---------------------------|-----------------------------------|
| `app.py` (full app)       | `backend/app.py` (entry point)    |
| `label_image.py`          | `backend/inference/tf_inference.py` (refactored) |
| `templates/index1.html`   | `frontend/src/pages/Home.jsx`     |
| `templates/about.html`    | `frontend/src/pages/AboutAlzheimers.jsx` |
| `templates/model.html`    | `frontend/src/pages/AboutProject.jsx` |
| `templates/base.html`     | `frontend/src/components/layout/Navbar.jsx + Footer.jsx` |
| `templates/index.html`    | `frontend/src/pages/Detection.jsx`|
| No equivalent             | `frontend/src/pages/Team.jsx`     |
| jQuery + Bootstrap JS     | React + Tailwind CSS              |

### Preserved Files (UNCHANGED)
- `retrained_graph.pb` - Frozen TensorFlow graph
- `retrained_labels.txt` - Model labels
- `retrain.py` - Original training script
- `dataset/` - Training data
- `images/` - Test images

### Prediction Behavior
- The same `retrained_graph.pb` model is used
- Preprocessing parameters (299x299, mean=128, std=128) are identical
- The inference logic is preserved from `label_image.py`
- **New**: Confidence score is now returned alongside the prediction

## Environment Variables

Create a .env file in the `backend/` directory:

```env
FLASK_ENV=development
FLASK_APP=app.py
FLASK_DEBUG=1
```

## Troubleshooting

### TensorFlow Compatibility
This project requires TensorFlow 1.15 which supports Python ≤ 3.7. If using a newer Python version, consider using:
- A Python 3.7 virtual environment
- Docker container with TensorFlow 1.15
- The `tensorflow==1.15.0` CPU-only package

### CORS Issues
The Flask backend has CORS enabled. If you encounter CORS errors, ensure:
1. The backend is running on port 5000
2. The frontend proxy setting in `vite.config.js` is correct

### File Upload Errors
- Check that the `backend/uploads/` directory exists
- Ensure the uploaded file is within the 16MB size limit
- Verify the file format is one of: PNG, JPG, JPEG, BMP, GIF

## License

This project is for educational and research purposes only.
