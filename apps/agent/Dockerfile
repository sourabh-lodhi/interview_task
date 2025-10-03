FROM python:3.11-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
RUN pip install --upgrade pip \
    && pip install fastapi==0.112.0 uvicorn[standard]==0.30.0 redis==5.0.7 httpx==0.27.0 pydantic==2.8.2 \
       beautifulsoup4==4.12.3 readability-lxml==0.8.1 langchain==0.2.14 langgraph==0.1.23 tiktoken==0.7.0
COPY src ./src
EXPOSE 8000
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]


