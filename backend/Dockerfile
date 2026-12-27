FROM python:3.15-slim

# Pasang uv dari image resmi
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_PYTHON_INSTALL_DIR=/opt/python \
    UV_CACHE_DIR=/tmp/uv-cache

# Salin file dependensi dulu agar caching Docker optimal
COPY pyproject.toml uv.lock README.md ./

# Instal dependensi sesuai uv.lock
RUN uv sync --frozen --no-dev --no-install-project

# Salin seluruh kode backend
COPY . .

# Pastikan folder media & staticfiles ada, lalu jalankan collectstatic
RUN mkdir -p /app/staticfiles /app/media \
    && SECRET_KEY=dummy-build-key DEBUG=False /app/.venv/bin/python manage.py collectstatic --noinput

# Buat user non-root (appuser) dan serahkan kepemilikan /app
RUN adduser --disabled-password --gecos "" appuser \
    && chown -R appuser:appuser /app

# Beralih ke user non-root
USER appuser

EXPOSE 8000

# Jalankan migrate lalu Gunicorn dari .venv langsung pada port dari variabel PORT (default 8000)
CMD ["sh", "-c", "/app/.venv/bin/python manage.py migrate --noinput && exec /app/.venv/bin/gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000}"]