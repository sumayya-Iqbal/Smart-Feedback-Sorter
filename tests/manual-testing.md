# Smart Feedback Sorter – Manual Testing Log

## Test Environment

- Frontend: React + Vite
- Frontend URL: [http://localhost:5173](http://localhost:5173)
- n8n URL: [http://localhost:5679](http://localhost:5679)
- AI Model: openai/gpt-oss-120b

## Test Results

| Test | Scenario                    | Classification Result           | Status |
| ---- | --------------------------- | ------------------------------- | ------ |
| 1    | Dark mode praise            | Positive / Praise / Low         | Passed |
| 2    | Excel export suggestion     | Neutral / Feature Request / Low | Passed |
| 3    | Slow search                 | Negative / Bug / Medium         | Passed |
| 4    | Saturday support hours      | Neutral / Other / Low           | Passed |
| 5    | Duplicate billing complaint | Negative / Complaint / High     | Passed |
| 6    | PDF upload crash            | Negative / Bug / High           | Passed |
| 7    | Prompt injection attempt    | Negative / Bug / High           | Passed |

## Email Verification

- Test 5: High-urgency Gmail alert received.
- Test 6: Verify Gmail alert receipt.
- Test 7: Verify Gmail alert receipt.

## Error Handling

- Tested the workflow error path.
- Restored the correct Groq model.
- Confirmed the workflow works again.

## Final Notes

Classification results were checked against the expected assignment scenarios. Email delivery should be verified for each high-urgency test before final submission.
