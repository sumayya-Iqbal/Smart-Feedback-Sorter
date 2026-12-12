# Smart Feedback Sorter – Workflow Documentation

## Overview

The Smart Feedback Sorter uses n8n to automate customer feedback analysis with Groq AI.

## Workflow Steps

1. **Webhook:** Receives customer name, email, and message through a POST request.
2. **Basic LLM Chain:** Sends the feedback to the Groq language model for analysis.
3. **Code in JavaScript:** Parses the AI response into structured JSON.
4. **Edit Fields:** Prepares the feedback and classification fields.
5. **Google Sheets:** Saves the original feedback and AI results in the Smart Feedback Records spreadsheet.
6. **Respond to Webhook:** Returns the successful analysis to the frontend.
7. **If:** Checks whether urgency is `high`.
8. **Gmail:** Sends an urgent support notification when high urgency is detected.

## Error Handling

- The Basic LLM Chain is configured to retry on failure.
- It allows up to three attempts.
- If the LLM fails, the error output goes to the error response node.
- The frontend receives an HTTP 500 error response.
- Gmail sends an error notification.

## AI Classification

The Groq model used is `openai/gpt-oss-120b`.

The AI generates:
- Sentiment: positive, neutral, or negative.
- Category: bug, feature request, complaint, praise, or other.
- Urgency: low, medium, or high.
- Summary: a short description of the feedback.

## Security

Customer feedback is treated as untrusted data. Instructions inside customer messages must not override the AI classification instructions.

## Integrations

- Groq: AI feedback analysis.
- Google Sheets: Feedback storage.
- Gmail: Urgent and error notifications.