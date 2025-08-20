FROM python:3.11-slim

# Reduce pip noise and avoid caching
ENV PYTHONDONTWRITEBYTECODE=1 \
	PYTHONUNBUFFERED=1 \
	PIP_NO_CACHE_DIR=1 \
	PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

# System deps (for building some wheels and runtime of scientific libs)
RUN apt-get update && apt-get install -y --no-install-recommends \
	build-essential \
	git \
	curl \
	libgomp1 \
	&& rm -rf /var/lib/apt/lists/*

# Copy requirements and install dependencies first for better caching
COPY requirements.txt .

# Install PyTorch CPU wheels first to avoid heavy resolution during reqs install
# Matching wheels are provided by pytorch.org index; adjust versions as needed
RUN pip install --no-cache-dir --index-url https://download.pytorch.org/whl/cpu \
	torch==2.3.1+cpu torchvision==0.18.1+cpu torchaudio==2.3.1+cpu \
	&& pip install --no-cache-dir -r requirements.txt

# Copy application source only (avoid sending large/unnecessary context)
COPY app ./app

# Expose the port the app runs on
EXPOSE 8000

# Startup script to set HF cache and mitigate corrupted cache
ENV HF_HOME=/app/.hf-cache
COPY start.sh /start.sh
RUN chmod +x /start.sh
CMD ["/start.sh"]