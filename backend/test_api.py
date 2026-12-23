import requests

response = requests.post(
    "http://127.0.0.1:5000/start",
    json={"human_symbol": "X"}
)

print(response.json())

response = requests.post(
    "http://127.0.0.1:5000/move",
    json={"position": 4}
)

print(response.json())