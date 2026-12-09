FROM node:22-alpine AS frontend
WORKDIR /build/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
# Vue embeds these public values at build time. Never pass OAuth secrets here.
ARG VUE_APP_GOOGLE_CLIENT_ID
ARG VUE_APP_MICROSOFT_CLIENT_ID
ARG VUE_APP_POSTHOG_API_KEY
ARG VUE_APP_GOATCOUNTER_ENDPOINT
RUN npm run build

FROM golang:1.25-alpine AS backend
WORKDIR /build/server
COPY server/go.mod server/go.sum ./
RUN go mod download
COPY server/ ./
RUN CGO_ENABLED=0 go build -buildvcs=false -o /build/timeful .

FROM alpine:3.23
RUN apk add --no-cache ca-certificates tzdata \
    && adduser -D -g '' appuser \
    && mkdir -p /app \
    && chown appuser:appuser /app
WORKDIR /app
COPY --from=backend /build/timeful ./timeful
COPY --from=frontend /build/frontend/dist ./frontend/dist
USER appuser
EXPOSE 3002
CMD ["./timeful", "-release=true"]
