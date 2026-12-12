# Smart Feedback Sorter – Setup Guide

## Requirements

- Node.js and npm
- Docker Desktop
- n8n
- Groq API account
- Google account for Sheets and Gmail

## 1. Start n8n

Make sure Docker Desktop is running and your `n8n-smart-feedback` container is active.

Open:

`http://localhost:5679`

## 2. Import the Workflow

1. Open n8n.
2. Import `n8n/smart-feedback-sorter.json`.
3. Configure Groq, Google Sheets, and Gmail credentials.
4. Verify the spreadsheet and email settings.
5. Publish the workflow.

## 3. Configure the Frontend

Open the frontend folder and configure the centralized `WEBHOOK_URL` setting to use:

`http://localhost:5679/webhook/smart-feedback`

## 4. Install Dependencies

Open a terminal in the frontend folder:

```bash
npm install
```

## 5. Run the Application

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 6. Test the Application

Submit feedback using the form and verify:

- AI classification appears in the UI.
- Feedback is saved in Google Sheets.
- High-urgency feedback triggers a Gmail alert.
- Workflow errors display a friendly message.