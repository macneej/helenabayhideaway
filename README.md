# Helena Bay Nature Hideaway

Static brochure site for [helenabayhideaway.co.nz](https://www.helenabayhideaway.co.nz/). Booking and contact go out to Houfy and Airbnb — no on-site forms or cookie banner.

## Stack

Same pins as artists.org.nz:

- Node **26.15.0**
- Next.js **16.5.2**
- React **19.3.1**
- TypeScript **5.7.3**
- Tailwind CSS **4.x**

Local port: **3041** → [http://localhost:3041](http://localhost:3041)

## Local run

```bash
cd helenabayhideaway
nvm install 26.15.0   # once
nvm use
npm install
npm run dev
```

Open [http://localhost:3041](http://localhost:3041).

## Build

```bash
nvm use
npm run build
npm start
```

## Docker image (you run this)

```bash
cd helenabayhideaway
docker build -t helenabayhideaway-app .
docker run --rm -p 3041:3000 helenabayhideaway-app
```

Container listens on **3000** inside; map any host port you like.

## Booking links

Centralised in `src/lib/site.ts`:

- Houfy: `https://www.houfy.com/468034`
- Airbnb: `https://www.airbnb.co.nz/rooms/1035194306280866793?...`
- YouTube: `https://www.youtube.com/watch?v=WEsR4muK34I`

## DNS / production cutover (pasteable — agent does not wire this)

When the image is ready on your droplet, you’ll typically:

1. Add a compose service similar to other Next apps (host port → container `3000`).
2. Point nginx for `helenabayhideaway.co.nz` / `www` at that upstream.
3. Flip DNS A/AAAA (or CNAME) to the server once the vhost responds on HTTP(S).
4. Issue/renew TLS (certbot or your existing cert flow).

Example nginx server block shape (adjust paths/upstream name to match your host):

```nginx
upstream helenabayhideaway {
  server 127.0.0.1:3XXX;  # host-mapped port from compose
}

server {
  listen 80;
  server_name helenabayhideaway.co.nz www.helenabayhideaway.co.nz;
  return 301 https://www.helenabayhideaway.co.nz$request_uri;
}

server {
  listen 443 ssl http2;
  server_name www.helenabayhideaway.co.nz helenabayhideaway.co.nz;

  # ssl_certificate / ssl_certificate_key — your usual paths

  location / {
    proxy_pass http://helenabayhideaway;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Do **not** edit `server-documentation/docker-compose.yml` from the agent unless you ask for that separately. Keep Houfy’s custom-domain setting updated after cutover so the marketplace listing still points at the new site.
