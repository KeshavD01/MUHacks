# test_api.py
import requests
import json

def test_factcheck():
    url = "http://localhost:8000/api/factcheck"
    
    payload = {
        "message": "A new virus called XJ-21 has been detected in Mumbai. WHO has issued a global alert saying it spreads via touching cash notes.",
        "run_id": "test-123"
    }
    
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            print("\n✅ SUCCESS!")
            print(f"Verdict: {data['result']['comprehensive_verdict'].get('overall_verdict', 'N/A')}")
            print(f"Confidence: {data['result']['comprehensive_verdict'].get('confidence_score', 'N/A')}")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_factcheck()