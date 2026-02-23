FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY ./app ./app
COPY ./services ./services
COPY ./repositories ./repositories
COPY ./models ./models
COPY ./schemas ./schemas
COPY ./external ./external
COPY ./data ./data

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]