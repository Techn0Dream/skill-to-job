# Use official Python lightweight image
FROM python:3.10-slim

# Set working directory
WORKDIR /app

# Install curl for HEALTHCHECK
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

# Upgrade pip and install requirements
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip \\
    && pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application files
COPY . .

# Set up a non-root user for security (Industry Best Practice)
RUN useradd -m appuser && chown -R appuser /app
USER appuser

# Expose port (Documentation purpose)
EXPOSE 8000

# Health check matching our /health endpoint
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD curl -f http://localhost:8000/health || exit 1

# Command to run the application using Uvicorn
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
