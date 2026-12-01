# NetPortal Tanıtım Web Sayfası için hafif Nginx üretim imajı
FROM nginx:alpine

# Sağlık kontrolü ve Europe/Istanbul saat dilimi paketlerini kur
RUN apk add --no-cache curl tzdata

# NetPortal standardı olan Europe/Istanbul saat dilimini ayarla
ENV TZ=Europe/Istanbul

# Özel Nginx yapılandırmasını varsayılan sunucu tanımıyla değiştir
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Yalnızca üretim web dosyalarını Nginx kök dizinine kopyala
COPY index.html gizlilik.html kvkk.html privacy.html terms.html favicon.svg share.jpg /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY css /usr/share/nginx/html/css
COPY data /usr/share/nginx/html/data
COPY images /usr/share/nginx/html/images
COPY js /usr/share/nginx/html/js
COPY screenshots /usr/share/nginx/html/screenshots
RUN rm -f /usr/share/nginx/html/screenshots/README.md

# HTTP trafiği için 80 numaralı portu dışa aç
EXPOSE 80

# Konteyner sağlık durumunu /health uç noktasından izle
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -fsS http://127.0.0.1/health || exit 1
