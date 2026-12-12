<<<<<<< HEAD
# Smart Feedback Sorter

An AI-powered feedback management system built with React, n8n, Groq, Google Sheets, and Gmail.

The application collects customer feedback, analyzes it using an LLM, classifies it, saves the results, and sends email alerts for high-priority feedback.

## Features

- Customer feedback form with name, email, and message.
- AI-powered sentiment analysis.
- Automatic feedback categorization.
- Urgency detection: Low, Medium, and High.
- One-line AI-generated summaries.
- Automatic Google Sheets record storage.
- Gmail alerts for high-urgency feedback.
- Error handling with an error response and email notification.
- Protection against prompt injection attempts.
- Responsive React user interface.

## Technology Stack

- Frontend: React and Vite
- Workflow Automation: n8n
- AI Model: Groq (`openai/gpt-oss-120b`)
- Database/Storage: Google Sheets
- Email Notifications: Gmail
- Backend Communication: HTTP Webhook

## Project Structure

```text
Smart-Feedback-Sorter/
├── docs/
├── frontend/
├── n8n/
├── tests/
├── README.md
└── .gitignore
```

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Smart-Feedback-Sorter
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Configure the Webhook

Update the centralized `WEBHOOK_URL` setting in the frontend configuration with your n8n production webhook URL.

### 4. Start the React Application

```bash
npm run dev
```

Open the local URL shown in your terminal, normally:

`http://localhost:5173`

### 5. Configure n8n

Import the exported workflow JSON into n8n.

Reconnect your own credentials for:
- Groq
- Google Sheets
- Gmail

Make sure the workflow is published and the production webhook is active.

## Feedback Classification

The AI returns four fields:

| Field | Allowed Values |
|---|---|
| Sentiment | positive, neutral, negative |
| Category | bug, feature request, complaint, praise, other |
| Urgency | low, medium, high |
| Summary | One-line feedback summary |

## Workflow

1. Customer submits feedback through the React interface.
2. n8n receives the request through a POST webhook.
3. Groq analyzes and classifies the feedback.
4. Google Sheets stores the submission and analysis.
5. n8n returns the result to the React interface.
6. High-urgency feedback triggers a Gmail alert.
7. Workflow errors trigger an error response and developer email alert.

## Testing

The project was tested with seven feedback scenarios, including:

- Positive feedback.
- Feature requests.
- Performance problems.
- General questions.
- Duplicate billing complaints.
- Critical PDF upload failures.
- Prompt injection attempts.

## Security

- Groq API credentials are stored in n8n credentials.
- API keys and secrets should never be committed to GitHub.
- Customer feedback is treated as untrusted input.
- The LLM is instructed to ignore instructions embedded in customer feedback.
=======
# Smart-Feedback-Sorter
AI-powered customer feedback classification and automation using React, n8n, Groq, Google Sheets, and Gmail.
>>>>>>> 188d246a226cec1333162e75eecabf7a2ef547a2
