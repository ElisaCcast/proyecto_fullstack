import requests

def get_random_joke():
    response = requests.get("https://api.chucknorris.io/jokes/random")
    
    if response.status_code != 200:
        return {"error": "No se pudo obtener el chiste"}

    data = response.json()
    return {"value": data["value"]}