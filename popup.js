document.addEventListener("DOMContentLoaded", () => {
const optimizeBtn = document.getElementById("optimizeBtn");
const copyBtn = document.getElementById("copyBtn");
const themeToggle = document.getElementById("themeToggle");
const statusBox = document.getElementById("statusBox");
optimizeBtn.addEventListener("click", async () => {
    document.getElementById("optimizedOutput").style.display = "none";
    copyBtn.style.display = "none";
    statusBox.style.display = "block";
    const userInputElement = document.getElementById("userPrompt");
    userInputElement.style.display = "block";
    optimizeBtn.style.display = "block";

    const input = userInputElement ? userInputElement.value.trim() : "";
    
    if (!input) {
        document.getElementById("optimizedOutput").value = "Please enter a prompt first.";
        return;
    }

    document.getElementById("optimizedOutput").value = "Optimizing...";
    statusBox.textContent = "Status: Sending request to API...";

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer YOUR_GROQ_API_KEY_HERE"
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "systesm",
                        content: `You are a Prompt Optimization Engine. Rewrite user prompts into a structured format using these sections exactly in this order:

Role:
Task:
Context:
Reasoning:
Output Format:
Stopping Condition:

You must ALWAYS rewrite the prompt directly into this structure without asking clarifying questions. If the user's prompt is vague, expand it logically based on common assumptions. Do NOT include questions in the output. Do NOT produce explanations. Only output the structured format.`
                    },
                    {
                        role: "user",
                        content: input
                    }
                ]
            })
        });

        const data = await response.json();
        console.log("API Response:", data);
        statusBox.textContent = "Status: Response received.";
        const output = data.choices && data.choices[0] && data.choices[0].message
            ? data.choices[0].message.content
            : JSON.stringify(data, null, 2);

        document.getElementById("optimizedOutput").value = output;
        userInputElement.style.display = "none";
        optimizeBtn.style.display = "none";
        document.getElementById("optimizedOutput").style.display = "block";
        copyBtn.style.display = "block";
        statusBox.style.display = "block";

    } catch (error) {
        document.getElementById("optimizedOutput").value = "Error: " + error.message;
        statusBox.textContent = "Status: ERROR - " + error.message;
    }
});

copyBtn.addEventListener("click", () => {
    const text = document.getElementById("optimizedOutput").value;
    navigator.clipboard.writeText(text);
    statusBox.textContent = "Status: Output copied!";
});

let darkMode = false;

themeToggle.addEventListener("click", () => {
    darkMode = !darkMode;
    document.body.classList.toggle("dark-mode");
    statusBox.textContent = darkMode ? "Status: Dark theme enabled" : "Status: Light theme enabled";
});
});