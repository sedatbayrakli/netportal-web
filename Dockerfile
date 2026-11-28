# NetPortal Tanıtım Web Sayfası için hafif Nginx üretim imajı
FROM nginx:alpine

# Sağlık kontrolü ve Europe/Istanbul saat dilimi paketlerini kur
RUN apk add --no-cache curl tzdata

# NetPortal standardı olan Europe/Istanbul saat dilimini ayarla
ENV TZ=Europe/Istanbul

# Özel Nginx yapılandırmasını varsayılan sunucu tanımıyla değiştir
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Statik web dosyalarını Nginx kök dizinine kopyala
COPY . /usr/share/nginx/html/

# HTTP trafiği için 80 numaralı portu dışa aç
EXPOSE 80

# Konteyner sağlık durumunu /health uç noktasından izle
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -fsS http://127.0.0.1/health || exit 1
