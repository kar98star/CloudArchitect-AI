# CloudArchitect AI

An AI-powered tool that designs AWS cloud architectures from a plain-English description of your project. Describe what you want to build, and CloudArchitect AI generates an architecture flow, the recommended AWS services for each layer, security recommendations, and best practices.

**Live demo:** https://cloudarchitect.clouddel.in

---

## Features

- Generate an AWS architecture from a natural-language project description
- Layer-by-layer breakdown (client, API gateway, compute, database, messaging, storage)
- Recommended AWS services for each component
- Security recommendations (WAF, encryption, IAM, and more)
- AWS best practices (auto scaling, Multi-AZ, cost optimization)
- Visual architecture flow diagram
- Responsive dark-themed UI

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Axios |
| Backend | Node.js, Express |
| AI | Google Gemini API |
| Hosting | AWS EC2 (Ubuntu) |
| Process manager | PM2 |
| Reverse proxy | Nginx |
| HTTPS | Let's Encrypt (Certbot) |

## Project Structure

```
CloudArchitect-AI/
├── backend/
│   ├── server.js          # Express server entry point
│   ├── services/          # Gemini AI integration
│   ├── package.json
│   └── .env               # Not committed (see below)
├── frontend/
│   ├── src/
│   │   ├── components/    # UI components (e.g. ArchitectureDiagram)
│   │   └── services/api.js
│   ├── index.html
│   └── package.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later (Node 20 recommended)
- npm
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 1. Clone the repository

```bash
git clone https://github.com/kar98star/CloudArchitect-AI.git
cd CloudArchitect-AI
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Start the server:

```bash
node server.js
```

Check that it works:

```bash
curl http://localhost:5000
# {"success":true,"message":"CloudArchitect AI Backend Running"}
```

### 3. Set up the frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app opens at `http://localhost:5173`. Make sure the API base URL in `frontend/src/services/api.js` points to your backend (`http://localhost:5000` for local development).

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |
| `PORT` | Backend port (default `5000`) | No |

> Never commit your `.env` file or API keys. The `.env` file is listed in `.gitignore`.

## Deployment on AWS EC2

This project is deployed on an Ubuntu EC2 instance behind Nginx with HTTPS. The steps below summarize the setup.

### 1. Prepare the server

```bash
sudo apt update
sudo apt install -y git nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2 serve
```

### 2. Clone and install

```bash
git clone https://github.com/kar98star/CloudArchitect-AI.git
cd CloudArchitect-AI/backend && npm install
cd ../frontend && npm install
```

Create `backend/.env` with your `GEMINI_API_KEY`.

### 3. Build the frontend

Set the API base URL in `frontend/src/services/api.js` to your domain (for example `https://your-domain.com/api`), then:

```bash
cd frontend
npm run build
```

### 4. Run with PM2

```bash
cd ~/CloudArchitect-AI/backend
pm2 start server.js --name backend

cd ~/CloudArchitect-AI/frontend
pm2 start "serve -s dist -l 3000" --name frontend

pm2 save
pm2 startup
```

Run the command that `pm2 startup` prints so the apps restart after a reboot.

### 5. Configure Nginx

Edit `/etc/nginx/sites-available/default`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
    }

    location /api/ {
        proxy_pass http://localhost:5000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_read_timeout 120s;
    }
}
```

```bash
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl enable nginx
```

### 6. Enable HTTPS

Point your domain's A record to the server's Elastic IP, then:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### 7. Security group settings

| Port | Purpose | Source |
|---|---|---|
| 22 | SSH | Your IP only |
| 80 | HTTP | Anywhere |
| 443 | HTTPS | Anywhere |

Ports 3000 and 5000 do not need to be public, since Nginx proxies to them locally.

### Updating the live site

```bash
cd ~/CloudArchitect-AI
git pull
cd backend && npm install && pm2 restart backend
cd ../frontend && npm install && npm run build && pm2 restart frontend
```

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Health check |

Additional endpoints for generating architectures are defined in `backend/server.js`. In production they are available under `/api/`.

## Roadmap

- Export architecture as PNG or PDF
- Save and share generated architectures
- Cost estimation per architecture
- Support for Azure and Google Cloud
- User accounts and history

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License. Add a `LICENSE` file to the repository if you want this to apply.

## Author

**Kartikeya Verma**
GitHub: [@kar98star](https://github.com/kar98star)
