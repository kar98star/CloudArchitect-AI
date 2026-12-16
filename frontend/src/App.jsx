import jsPDF from "jspdf";
import { useState } from "react";
import ArchitectureDiagram from "./components/ArchitectureDiagram";
import ChatAssistant from "./components/ChatAssistant";
import { analyzeRequirement } from "./services/api";
import "./app.css";

function App() {
const [requirement, setRequirement] = useState("");
const [result, setResult] = useState(null);
const [loading, setLoading] = useState(false);
const [history, setHistory] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("architectureHistory")
    ) || [];
  } catch {
    return [];
  }
});

const handleAnalyze = async () => {
if (!requirement.trim()) {
alert("Please enter your project requirement");
return;
}

try {
  setLoading(true);

  const response = await analyzeRequirement(
    requirement
  );

  console.log(
  JSON.stringify(response.architecture, null, 2)
);

  setResult(response);

  const updatedHistory = [
    requirement,
    ...history,
  ].slice(0, 5);

  localStorage.setItem(
    "architectureHistory",
    JSON.stringify(updatedHistory)
  );

  setHistory(updatedHistory);
} catch (error) {
  console.error(error);
  alert("Failed to generate architecture");
} finally {
  setLoading(false);
}
};

const downloadPDF = () => {
  if (!result) return;

  const doc = new jsPDF();

  let y = 20;

  doc.setFontSize(18);
  doc.text("CloudArchitect AI Report", 20, y);

  y += 15;

  doc.setFontSize(12);

  doc.text(
    `Requirement: ${result.requirement}`,
    20,
    y
  );

  y += 15;

  doc.text("AWS Architecture:", 20, y);

  y += 10;

  result.architecture?.forEach((item) => {
    doc.text(`• ${item.component}`, 25, y);
    y += 8;
    doc.text(item.description, 30, y);
    y += 10;
  });

  y += 10;

  doc.text(
    "Security Recommendations:",
    20,
    y
  );

  y += 10;

  result.security?.forEach((item) => {
    doc.text(`• ${item}`, 25, y);
    y += 8;
  });

  y += 10;

  doc.text(
    `Estimated Cost: ${result.estimatedCost}`,
    20,
    y
  );

  y += 15;

  doc.text("AI Reasoning:", 20, y);

  y += 10;

  result.reasoning?.forEach((item) => {
    doc.text(`• ${item}`, 25, y);
    y += 8;
  });

  doc.save("cloudarchitect-report.pdf");
};

const downloadTerraform = () => {
  if (!result?.terraform) return;

  const blob = new Blob(
    [result.terraform],
    { type: "text/plain" }
  );

  const url =
    window.URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;
  link.download = "main.tf";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  window.URL.revokeObjectURL(url);
};

return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">CA</span>
          <span>CloudArchitect <b>AI</b></span>
        </div>
        <div className="status-pill"><span /> AI assistant ready</div>
      </header>

      <main className="container">
        <section className="hero-section">
          <div className="eyebrow">AWS ARCHITECTURE COPILOT</div>
          <h1>Build smarter cloud systems</h1>
          <p className="subtitle">
            Turn a project idea into a complete AWS architecture, cost estimate,
            security guidance, and deployment plan.
          </p>

          <div className="input-section">
            <div className="prompt-label">
              <span>Describe your project</span>
              <span>{requirement.length} characters</span>
            </div>
            <textarea
              placeholder="Example: Build a food delivery application for 50,000 users with real-time order tracking..."
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
            />
            <div className="prompt-footer">
              <span className="prompt-tip">Tip: include users, scale, and key integrations</span>
              <button
                className="primary-button"
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? (
                  <><span className="spinner" /> Generating...</>
                ) : (
                  <>Generate architecture <span aria-hidden="true">→</span></>
                )}
              </button>
            </div>
          </div>
        </section>

  {result && (
    <>
      {/* Architecture Diagram */}
      <div className="diagram-card">
        <h2>🏗 Architecture Flow</h2>

        <ArchitectureDiagram
          services={(result.architecture || []).map((item) => item.component)}
        />
      </div>

      {/* Main Cards */}
      <div className="results">

        {/* Architecture */}
        <div className="card">
          <h2>🏗 AWS Architecture</h2>

          <ul>
            {(result.architecture || []).map((item, index) => (
              <li key={index}>
                <strong>{item.component}</strong>
                <br />
                {item.description}
                <br />
                <small>
                  {item.services?.join(", ")}
                </small>
              </li>
            ))}
          </ul>
        </div>

        {/* Security */}
        <div className="card">
          <h2>🔐 Security Recommendations</h2>

          <ul>
            {(result.security || []).map(
              (item, index) => (
                <li key={index}>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* AWS Best Practices */}
        <div className="card">
          <h2>☁️ AWS Best Practices</h2>

          <ul>
            {(result.bestPractices || []).map(
              (item, index) => (
                <li key={index}>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Cost Column */}
        <div className="cost-column">

          <div className="card cost-card">
            <h2>💰 Estimated Cost</h2>

            <p className="cost">
              {result.estimatedCost ||
                "$0/month"}
            </p>
          </div>

          <div className="card">
            <h2>💵 Cost Breakdown</h2>

            
<ul>
  {(
    Array.isArray(result.costBreakdown)
      ? result.costBreakdown
      : Object.entries(result.costBreakdown || {}).map(
          ([service, cost]) => ({
            service:
              typeof cost === "object" && cost !== null
                ? cost.service || service
                : service,
            cost:
              typeof cost === "object" && cost !== null
                ? cost.cost
                : cost,
          })
        )
  ).map((item, index) => (
    <li key={index}>
      <strong>{item.service}</strong>: $
      {item.cost}
    </li>
  ))}
</ul>

          </div>

        </div>
      </div>

      {/* AI Reasoning */}
      <div className="requirement-card">
        <h2>🤖 AI Reasoning</h2>

        <ul>
          {(result.reasoning || []).map(
            (item, index) => (
              <li key={index}>
                {item}
              </li>
            )
          )}
        </ul>
      </div>

      <div className="export-actions">
        <button onClick={downloadPDF}>
          📄 Export Report
        </button>
        <button
          onClick={downloadTerraform}
        >
          📥 Download Terraform
        </button>
      </div>

      {/* Terraform Code */}
      <div className="requirement-card">
        <h2>
          🏗 Terraform Infrastructure Code
        </h2>

        <pre className="terraform-code">
          {result.terraform ||
            "No Terraform generated"}
        </pre>
      </div>

      {/* Deployment Guide */}
<div className="requirement-card">
  <h2>🚀 Deployment Guide</h2>

  <ol className="deployment-guide">
    <li>Install Terraform on your system.</li>
    <li>Install and configure AWS CLI.</li>
    <li>Run <code>aws configure</code> and enter your AWS credentials.</li>
    <li>Save the generated Terraform code as <strong>main.tf</strong>.</li>
    <li>Open a terminal in the Terraform project folder.</li>
    <li>Run <code>terraform init</code>.</li>
    <li>Run <code>terraform plan</code> to preview the infrastructure.</li>
    <li>Run <code>terraform apply</code> to create AWS resources.</li>
    <li>Verify the deployed resources in the AWS Management Console.</li>
    <li>When finished, run <code>terraform destroy</code> to remove the resources.</li>
  </ol>
</div>

      {/* Requirement Summary */}
      <div className="requirement-card">
        <h2>📋 Project Requirement</h2>

        <p>{result.requirement}</p>
      </div>

      {/* Architecture History */}
      <div className="requirement-card">
        <h2>📜 Architecture History</h2>

        <ul>
          {history.map((item, index) => (
            <li key={index}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  )}
      </main>
  <ChatAssistant architecture={result} />
    </div>
  );
}

export default App;