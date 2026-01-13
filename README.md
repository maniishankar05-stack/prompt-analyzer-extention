Prompt Optimization Engine – Browser Extension

A lightweight browser extension that rewrites raw user prompts into a clean, structured, high-quality format using AI. It helps anyone—developers, creators, students—get clearer and more effective outputs from LLMs by automatically restructuring their prompts.

##What It Does

This extension takes any messy or unclear prompt and transforms it into a standardized, professional prompt format with sections like:
	•	Role
	•	Task
	•	Context
	•	Reasoning
	•	Output Format
	•	Stopping Condition

The user just types their raw prompt → clicks Optimize → gets a neatly structured version ready to paste into any LLM.

## Key Features
	• One-click prompt optimization
	• Fast API interaction using Groq’s Llama 3.1 model
	• Light / Dark theme toggle
	• Copy-to-clipboard button
	• Built-in status indicator (sending request, received, error, copied)
	• Auto-expands vague prompts with logical assumptions
	•	No clarifying questions — outputs structured format directly

## How It Works

The extension sends your raw text to the Groq API with a predefined system instruction that forces the AI to rewrite the input into the exact structure every time.
The UI updates dynamically to show progress and handles errors gracefully.

## Tech Stack
	•	JavaScript (Vanilla JS) – UI logic
	•	HTML / CSS – Popup UI
	•	Groq API – AI-generated prompt optimization
	•	Chrome Extension APIs – Clipboard + DOM behavior

## Repo Structure

/popup.html        → UI layout
/popup.js          → API calls + logic
/styles.css        → UI styling + dark mode
/manifest.json     → Chrome extension configuration

## How to Use
	1.	Install the extension
	2.	Enter any rough or unclear prompt
	3.	Click Optimize
	4.	Copy the structured prompt and use it anywhere

## Future Enhancements
	•	Support for multiple optimization modes
	•	Customizable frameworks
	•	History + saved prompts
	•	Offline prompt templates

