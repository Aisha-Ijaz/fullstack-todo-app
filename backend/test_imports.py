import sys
import os
import traceback

# Add the src directory to the Python path
sys.path.insert(0, os.path.join(os.getcwd(), 'src'))

print('Attempting to import main app...')

try:
    from main import app
    print('Main app imported successfully!')
    
    # Try to import the API routes separately
    print('Attempting to import API routes...')
    from api.api_v1 import api_router
    print('API routes imported successfully!')
    
    # If all imports are successful, try to run the server
    print('All imports successful. Ready to run server.')
    
except ImportError as e:
    print(f'ImportError: {e}')
    print('Traceback:')
    traceback.print_exc()
except Exception as e:
    print(f'General Error: {e}')
    print('Traceback:')
    traceback.print_exc()