const express = require("express");
const cors = require("cors");
require("dotenv").config();

const {
  generateArchitecture,
} = require("./services/geminiService");
const {
  generateAssistantReply,
} = require("./services/assistantService");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CloudArchitect AI Backend Running",
  });
});

app.post("/api/analyze", async (req, res) => {
  try {
    const { requirement } = req.body;

    if (!requirement) {
      return res.status(400).json({
        success: false,
        message: "Requirement is required",
      });
    }

    const result =
      await generateArchitecture(requirement);

    // DEBUG LOG
    console.log(
      "===================================="
    );
    console.log("ANALYSIS RESULT:");
    console.log(result);
    console.log(
      "===================================="
    );

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("API ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.post("/api/chat", async (req, res) => {
  const { message, history = [], architecture = null } = req.body || {};

  if (typeof message !== "string" || !message.trim() || message.length > 3000) {
    return res.status(400).json({
      success: false,
      message: "Message must be between 1 and 3000 characters",
    });
  }

  if (!Array.isArray(history) || history.length > 12) {
    return res.status(400).json({
      success: false,
      message: "Conversation history must contain no more than 12 messages",
    });
  }

  const validHistory = history.every(
    (entry) =>
      entry &&
      ["user", "assistant"].includes(entry.role) &&
      typeof entry.content === "string" &&
      entry.content.length <= 3000
  );

  if (!validHistory) {
    return res.status(400).json({
      success: false,
      message: "Conversation history contains an invalid message",
    });
  }

  if (
    architecture !== null &&
    (typeof architecture !== "object" ||
      Array.isArray(architecture) ||
      JSON.stringify(architecture).length > 12000)
  ) {
    return res.status(400).json({
      success: false,
      message: "Architecture context must be a JSON object under 12000 characters",
    });
  }

  try {
    const reply = await generateAssistantReply({
      message: message.trim(),
      history,
      architecture,
    });

    res.json({ success: true, reply });
  } catch (error) {
    console.error("ASSISTANT API ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Unable to generate an assistant response. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT}`
  );
});