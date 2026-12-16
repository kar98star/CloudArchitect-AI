# CloudArchitect AI

An AI-powered tool that designs AWS cloud architectures from a plain-English description of your project. Describe what you want to build, and CloudArchitect AI generates an architecture flow, the recommended AWS services for each layer, security recommendations, and best practices.

<<<<<<< HEAD
**Live demo:** https://cloudarchitect.clouddel.in
=======
Users can describe their application requirements, and the system uses Google Gemini AI to generate AWS architecture recommendations, estimated monthly costs, security best practices, architecture reasoning, and Terraform infrastructure-as-code suggestions.

The goal is to simplify cloud architecture planning and make AWS infrastructure design easier, faster, and more accessible.

## 🚀 Live Demo & Project Links

| Resource | Link |
|---|---|
| 🌐 Live Demo – AWS S3 | [Open CloudArchitect AI](http://cloudarchitect-ai-frontend-2026.s3-website.ap-south-1.amazonaws.com/) |
| ☁️ EC2 Deployment | [Open EC2 Application](http://3.110.204.184/) |
| 💻 GitHub Repository | [View Source Code](https://github.com/kar98star/Infrastructure-advisor) |

**Deployment Information:**
- Frontend Hosting: Amazon S3 Static Website Hosting
- Backend Hosting: Amazon EC2
- Web Server: Nginx
- Process Management: PM2
- AWS Region: Asia Pacific (Mumbai) – `ap-south-1`

> **Note:** The current deployment uses HTTP. HTTPS support through Amazon CloudFront is planned as a future enhancement.

## ✨ Key Features

- **AI-Powered Architecture Generation:** Generates AWS architecture recommendations from natural-language project requirements.
- **AWS Service Recommendations:** Suggests suitable AWS services based on application needs.
- **Cost Estimation:** Provides estimated monthly infrastructure costs and service-wise cost breakdowns.
- **Security Recommendations:** Suggests security best practices for the proposed architecture.
- **Architecture Reasoning:** Explains why particular AWS services are recommended.
- **Terraform Suggestions:** Generates Terraform infrastructure-as-code configuration.
- **Interactive Interface:** Provides a simple and user-friendly React-based interface.
- **Floating AI Assistant:** Ask AWS and cloud architecture follow-up questions in a responsive chat panel. When an architecture has been generated, the assistant can use its recommendations and cost estimate as context.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Cloud Platform | Amazon Web Services (AWS) |
| Compute | Amazon EC2 |
| Storage & Hosting | Amazon S3 |
| Web Server & Reverse Proxy | Nginx |
| Process Management | PM2 |
| Infrastructure as Code | Terraform |
| Version Control | Git, GitHub |

## 🏗️ How It Works

1. The user enters application requirements through the React frontend.
2. The frontend sends the requirements to the Node.js and Express backend.
3. The backend processes the request using the Google Gemini API.
4. Gemini generates AWS architecture recommendations, security practices, cost estimates, and Terraform suggestions.
5. The backend returns structured JSON data.
6. The frontend displays the generated architecture and recommendations.
7. The floating assistant sends chat messages and optional current-architecture context to `POST /api/chat`; replies are generated with the existing Gemini integration.

## ☁️ AWS Deployment Architecture

The application uses AWS services for hosting and deployment.

- **Amazon EC2:** Hosts the Node.js backend and an Nginx-served frontend.
- **Amazon S3:** Hosts the static React frontend.
- **Nginx:** Serves frontend files and acts as a reverse proxy for backend API requests.
- **PM2:** Keeps the Node.js backend process running.

## ⚙️ Run Locally

### Prerequisites

- Node.js and npm
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/kar98star/Infrastructure-advisor.git

cd Infrastructure-advisor
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm start
```

The backend will run on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `GEMINI_API_KEY` | Google Gemini API key |

**Security Reminder:** Never upload your `.env` file, API keys, or other sensitive credentials to GitHub.

## 📁 Project Structure

```text
Infrastructure-advisor/
│
├── backend/
│   ├── services/
│   │   ├── geminiAI.js
│   │   ├── geminiService.js
│   │   └── assistantService.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

*Note: This is a representative project structure. Adjust it to match the actual files and folders in the repository.*

## 🎯 Project Objectives

- Simplify AWS infrastructure planning.
- Help developers select appropriate AWS services.
- Provide early-stage cloud cost estimates.
- Encourage secure and scalable cloud architecture.
- Automate infrastructure planning using AI.

## 🔮 Future Enhancements

- Interactive AWS architecture diagrams.
- More accurate cost estimation using AWS Pricing APIs.
- Direct Terraform file export.
- Support for Microsoft Azure and Google Cloud Platform.
- AWS Well-Architected Framework recommendations.
- User authentication and saved architecture history.
- HTTPS deployment using Amazon CloudFront.

## 👨‍💻 Author

**Kartikeya Verma**

- GitHub: [kar98star](https://github.com/kar98star)
- Project Repository: [CloudArchitect AI](https://github.com/kar98star/Infrastructure-advisor)
>>>>>>> 0b3c2c4 (AI Added)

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
