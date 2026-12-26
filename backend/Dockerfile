FROM python:3.12-slim

# Pasang uv
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy

WORKDIR /app

# Salin file dependensi dulu agar caching Docker optimal
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

# Salin seluruh kode backend
COPY . .

# Buat folder media & staticfiles, lalu jalankan collectstatic
RUN mkdir -p /app/media /app/staticfiles \
    && SECRET_KEY=build-only-key DEBUG=False uv run python manage.py collectstatic --noinput

# Buat user non-root
RUN adduser --disabled-password --gecos "" appuser \
    && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000

# Jalankan migrate lalu Gunicorn di port dari variabel PORT (default 8000)
CMD ["sh", "-c", "uv run python manage.py migrate --noinput && uv run gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000}"]
