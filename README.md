# ☁️ CloudArchitect AI

**Design smarter cloud systems with the power of Artificial Intelligence.**

CloudArchitect AI is an AI-powered cloud architecture assistant that transforms project requirements into AWS architecture recommendations, estimated infrastructure costs, security guidance and deployment plans.

The platform simplifies cloud infrastructure planning for developers, students, startups and cloud engineers.

## 🌐 Live Demo

**Website:** https://cloudarchitect.clouddel.in

## 🚀 Features

- **AI-Powered Architecture Generation** — Generate AWS architecture recommendations from natural language project requirements.
- **AWS Service Recommendations** — Identify suitable cloud services based on application requirements.
- **Cost Estimation** — Generate estimated monthly infrastructure costs and service-wise cost breakdowns.
- **Architecture Visualization** — Visualize recommended cloud infrastructure.
- **AI Chat Assistant** — Ask follow-up questions about AWS services, architecture and cloud computing.
- **Security Recommendations** — Receive AI-generated cloud security guidance.
- **Deployment Planning** — Generate infrastructure deployment recommendations.
- **Terraform Generation** — Generate example Infrastructure as Code configurations.
- **Modern User Interface** — Interactive React-based frontend.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application development |
| CSS | User interface styling |
| Node.js | Backend runtime |
| Axios | API communication |
| Google Gemini API | AI-powered generation |
| AWS EC2 | Cloud hosting |
| PM2 | Application process management |
| Git & GitHub | Version control |

## 🏗️ System Architecture

```text
                 User
                   |
                   v
          Custom Domain / HTTPS
                   |
                   v
             AWS EC2 Instance
                   |
        +----------+----------+
        |                     |
        v                     v
   React Frontend       Node.js Backend
     Port 3000             Port 5000
        |                     |
        +---- REST API ------>|
                              |
                              v
                      Google Gemini API
                              |
                              v
                    AI-Generated Results
```

## ⚙️ How It Works

1. The user describes an application or project.
2. The frontend sends the requirements to the backend through a REST API.
3. The backend processes the requirements and communicates with Google Gemini.
4. Gemini generates cloud architecture recommendations.
5. The application presents recommended AWS services, cost estimates, security guidance and deployment information.
6. Users can ask additional questions through the integrated AI chat assistant.

## 📂 Project Structure

```text
CloudArchitect-AI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── app.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── services/
│   │   ├── geminiAI.js
│   │   └── assistantService.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## 💻 Local Installation

### Prerequisites

- Node.js
- npm
- Git
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/kar98star/CloudArchitect-AI.git
cd CloudArchitect-AI
```

### 2. Configure the backend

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

### 3. Configure the frontend

Open another terminal:

```bash
cd CloudArchitect-AI/frontend
npm install
npm run dev
```

Open the application:

```text
http://localhost:5173
```

Ensure that the frontend API configuration points to your local backend during development.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analyze` | Generate cloud architecture recommendations |
| POST | `/api/chat` | Communicate with the AI assistant |

## ☁️ AWS Deployment

The application is deployed on an AWS EC2 Ubuntu instance with PM2 managing the frontend and backend processes.

### Update the deployed application

```bash
cd ~/CloudArchitect-AI
git pull --ff-only origin main
```

Preserve and verify production-specific API configuration before rebuilding.

### Build the frontend

```bash
cd frontend
npm install
npm run build
```

### Update the backend

```bash
cd ../backend
npm install
```

### Restart application processes

```bash
pm2 restart backend
pm2 restart frontend
pm2 save
```

### Monitor application status

```bash
pm2 list
pm2 logs backend
```

## 🔐 Security

- API credentials are managed through backend environment variables.
- Gemini API keys should never be exposed in frontend code.
- The `.env` file should be excluded from Git version control.
- Production traffic is accessible through HTTPS.
- AI-generated infrastructure configurations should be reviewed before deployment.

## 📊 Example Use Cases

- Food delivery applications
- E-commerce platforms
- Healthcare management systems
- Educational platforms
- Real-time chat applications
- SaaS applications
- Video streaming platforms
- Enterprise cloud infrastructure

## 🔮 Future Enhancements

- Automated CI/CD using GitHub Actions
- Multi-cloud support for Azure and Google Cloud
- Interactive architecture diagram editing
- User authentication and project history
- Real-time AWS pricing integration
- AI model fallback and automatic retry mechanisms
- Infrastructure optimization recommendations

## ⚠️ Disclaimer

CloudArchitect AI provides AI-generated architecture recommendations and estimated infrastructure costs for educational and planning purposes.

Actual AWS costs may vary depending on region, traffic, resource utilization and service configuration. Generated Terraform configurations and security recommendations should be reviewed and validated before production use.

## 🤝 Contributing

Contributions, suggestions and feature requests are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a pull request.

## 👨‍💻 Author

Kartikeya Verma

GitHub: https://github.com/kar98star

---

**Built with AI. Powered by AWS. Designed for smarter cloud architecture.**

⭐ If you find this project useful, consider starring the repository.
