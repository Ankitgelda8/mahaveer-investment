# Mahaveer Investment — Website

Single-page marketing website for **Mahaveer Investment**, a Sharekhan franchise in Jalna, Maharashtra. Built with pure HTML/CSS/JS served by Express — deployable to Railway with one command.

---

## ✅ Before You Go Live — Customise These

Open `public/index.html` and search for the placeholders below:

| Placeholder | Replace with |
|---|---|
| `+91 XXXXX XXXXX` | Your actual phone number |
| `91XXXXXXXXXX` | Your WhatsApp number (digits only, no spaces) |
| `[Your Full Street Address]` | Shop/office address in Jalna |
| `info@mahaveerinvestment.com` | Your real email address |
| `© 2024` | Current year |

Do the same in `public/js/main.js` — one line:
```js
const waUrl = `https://wa.me/91XXXXXXXXXX?text=…`
```

---

## Local Development

```bash
cd MahaveerInvestment
npm install
npm run dev          # opens at http://localhost:3000
```

---

## 🚀 Deploy to Railway (Free Tier)

### Option A — GitHub (Recommended, Auto-Deploy)

1. **Push this folder as a new GitHub repo:**
   ```bash
   cd MahaveerInvestment
   git init
   git add .
   git commit -m "Initial commit — Mahaveer Investment website"
   # Create a new repo on github.com, then:
   git remote add origin https://github.com/YOUR_USERNAME/mahaveer-investment.git
   git push -u origin main
   ```

2. **Connect to Railway:**
   - Go to [railway.app](https://railway.app) → Sign up / Log in
   - Click **New Project** → **Deploy from GitHub repo**
   - Select your `mahaveer-investment` repo
   - Railway auto-detects Node.js and deploys in ~60 seconds

3. Railway gives you a free URL like:  
   `mahaveer-investment-production.up.railway.app`  
   Your site is live! ✅

### Option B — Railway CLI

```bash
npm install -g @railway/cli
railway login
railway init          # creates new project
railway up            # deploys current folder
railway domain        # shows your auto-assigned URL
```

---

## 🌐 Connect Your GoDaddy Domain

After deployment, Railway gives you a URL. Now connect your own domain.

### Step 1 — Add Custom Domain in Railway

1. Open Railway → your project → click your **service**
2. Go to **Settings → Networking → Custom Domains**
3. Click **+ Add Domain**
4. Type: `www.yourdomain.com` (e.g. `www.mahaveerinvestment.com`)
5. Railway shows you a **CNAME Target** — copy it (looks like `xxxxxxxx.railway.internal` or a `*.up.railway.app` value)

### Step 2 — Add DNS Record in GoDaddy

1. Log in to [GoDaddy](https://godaddy.com) → **My Products → DNS**
2. Click **Manage DNS** for your domain
3. **Add a CNAME record:**

   | Type  | Name | Value (Data)              | TTL  |
   |-------|------|---------------------------|------|
   | CNAME | www  | `<Railway CNAME target>`  | 1 hr |

4. Click Save.

### Step 3 — Forward Root Domain → www (GoDaddy)

GoDaddy doesn't support ALIAS records, so redirect `yourdomain.com` to `www.yourdomain.com`:

1. In GoDaddy DNS Manager scroll to **Forwarding**
2. Add forward: `yourdomain.com` → `https://www.yourdomain.com`  
   Type: **Permanent (301)**, Forward only

### Step 4 — Wait for DNS

DNS propagates within **10 min – 24 hours**. You can check progress at [dnschecker.org](https://dnschecker.org).

Once propagated, Railway automatically provisions a free **SSL/TLS certificate** (HTTPS) for your domain. ✅

---

## Project Structure

```
MahaveerInvestment/
├── server.js          ← Express server (serves /public)
├── package.json
├── railway.toml       ← Railway deploy config
├── .gitignore
└── public/
    ├── index.html     ← Full single-page website
    ├── css/
    │   └── style.css  ← All styles (responsive)
    └── js/
        └── main.js    ← Navbar, counters, form, animations
```

---

## Cost on Railway

- **Hobby Plan**: $5/month (includes $5 of usage credit — easily enough for a static site)
- **Free Tier**: Available with usage limits (may sleep after inactivity)

For a business site, the **$5/month Hobby plan** is recommended — no sleep, custom domain, SSL included.
