import sys
import os

# Add the backend directory to the Python path
sys.path.insert(0, os.path.abspath('.'))

# Import the app using absolute import
from src.main import app

# Run the server
import uvicorn
uvicorn.run(app, host='127.0.0.1', port=8000, reload=True)