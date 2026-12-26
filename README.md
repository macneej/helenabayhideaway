# Helena Bay Nature Hideaway

Static brochure site for [helenabayhideaway.co.nz](https://www.helenabayhideaway.co.nz/). Booking and contact go out to Houfy and Airbnb — no on-site forms or cookie banner.

## Stack

Same pins as artists.org.nz:

- Node **26.15.1**
- Next.js **16.5.2**
- React **19.3.1**
- TypeScript **5.7.3**
- Tailwind CSS **4.x**

Local port: **3041** → [http://localhost:3041](http://localhost:3041)  
Production host port: **3005** (compose `helenabayhideaway-app`)

## Local run

```bash
cd helenabayhideaway
nvm install 26.15.1   # once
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

## Docker (local smoke)

```bash
cd helenabayhideaway
docker build -t helenabayhideaway-app .
docker run --rm -p 3041:3000 helenabayhideaway-app
```

## Production deploy

**Local build + upload** (preferred):

```bash
cd /Users/jamesmacnee/loneliness/build_images
caffeinate -dims ./deploy.sh
```

Select **7) Helena Bay Hideaway**.

**Server load + restart:**

```bash
# once, if server-deploy.sh is stale:
scp /Users/jamesmacnee/loneliness/server-documentation/server-deploy.sh jamesmacnee@170.64.194.200:/tmp/
```

On the server (after merging `helenabayhideaway-app` into `/root/repositories/docker-compose.yml` from `server-documentation/docker-compose.yml`):

```bash
sudo mv /tmp/server-deploy.sh /root/repositories/build_images/ && sudo chmod +x /root/repositories/build_images/server-deploy.sh
sudo /root/repositories/build_images/server-deploy.sh
```

Choose **7) Helena Bay Hideaway**. Rails stays **8**.

Manual build/scp notes also live in `server-documentation/build commands` under `### HELENA BAY HIDEAWAY #####`.

## nginx + Cloudflare

Pasteable vhost: [`server-documentation/nginx-helenabayhideaway.conf`](../server-documentation/nginx-helenabayhideaway.conf)  
Full cutover (CF zone, NS flip, stop direct-to-origin): [`server-documentation/cloudflare/helenabayhideaway-cutover.md`](../server-documentation/cloudflare/helenabayhideaway-cutover.md)

Tied to the shared droplet Phase 3 lock in [`.cursor/plans/cloudflare_five-site_cutover_77567d1f.plan.md`](../.cursor/plans/cloudflare_five-site_cutover_77567d1f.plan.md) — do not CF-only the firewall until this zone is Active if the site is live on the droplet.

## Booking links

Centralised in `src/lib/site.ts`:

- Houfy: `https://www.houfy.com/468034`
- Airbnb: `https://www.airbnb.co.nz/rooms/1035194306280866793?...`
- YouTube: `https://www.youtube.com/watch?v=WEsR4muK34I`

Keep Houfy’s custom-domain setting updated after cutover so the marketplace listing still points at the new site.
