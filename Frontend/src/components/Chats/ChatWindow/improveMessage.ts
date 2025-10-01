import axios from "axios";
import { Alert } from "react-native";

export const handleImprove = async (originalMessage, setLoading, setOriginalMessage, setMessageText) => {
  if (!originalMessage.trim()) {
    Alert.alert("Input Error", "Please enter a message to improve.");
    return;
  }

  setLoading(true);

  try {
    const apiKey = "AIzaSyDARxmzFZpS-pLYlAQ3Ul-Ch1hc5VD1Tk8"; // Replace with your Gemini API key

    const payload = {
      contents: [
        {
          parts: [
            {
              text: `only improve the following message. Write a message in proper words and grammarand only return that message:\n\n"${originalMessage}"`,
            },
          ],
        },
      ],
    };

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Full API Response:", response.data);

    if (
      response.data &&
      response.data.candidates &&
      Array.isArray(response.data.candidates) &&
      response.data.candidates[0]?.content?.parts &&
      Array.isArray(response.data.candidates[0].content.parts) &&
      response.data.candidates[0].content.parts[0]?.text
    ) {
      const improvedText =
        response.data.candidates[0].content.parts[0].text ||
        "No improvement found.";
      setOriginalMessage(improvedText);
      setMessageText(improvedText);
    } else {
      throw new Error("Invalid response format from Gemini API");
    }
  } catch (error) {
    console.error("Error:", error.message || error);
    Alert.alert(
      "Error",
      "There was an error improving the message. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

