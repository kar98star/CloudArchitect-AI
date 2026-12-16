import axios from "axios";

const API_URL = "http://localhost:5000";

export const analyzeRequirement = async (requirement) => {
  const response = await axios.post(
    `${API_URL}/api/analyze`,
    {
      requirement,
    }
  );

  return response.data.data;
};

export const sendAssistantMessage = async (message, history, architecture) => {
  const response = await axios.post(`${API_URL}/api/chat`, {
    message,
    history,
    architecture,
  });

  return response.data.reply;
};