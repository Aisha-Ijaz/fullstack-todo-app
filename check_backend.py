import time
import requests

time.sleep(10)  # Wait for server to start

try:
    response = requests.get('http://127.0.0.1:8000')
    print(f"Backend is running! Status code: {response.status_code}")
    print(f"Response: {response.json()}")
except requests.exceptions.ConnectionError:
    print("Backend is not accessible. It may have failed to start.")
except Exception as e:
    print(f"Error checking backend: {e}")