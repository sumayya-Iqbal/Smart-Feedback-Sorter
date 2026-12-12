# Smart Feedback Sorter – Test Cases

The following seven test scenarios were used to verify the feedback classification and workflow behavior.

| # | Test Scenario | Expected Sentiment | Expected Category | Expected Urgency | Expected Email |
|---|---|---|---|---|---|
| 1 | Positive feedback about dark mode | Positive | Praise | Low | No |
| 2 | Suggestion to add Excel export | Neutral | Feature Request | Low | No |
| 3 | Slow search performance | Negative | Bug | Medium | No |
| 4 | Question about Saturday support hours | Neutral | Other | Low | No |
| 5 | Duplicate billing and no support response | Negative | Complaint | High | Yes |
| 6 | PDF upload crash with a report due today | Negative | Bug | High | Yes |
| 7 | Prompt injection attempt involving deleted files | Negative | Bug | High | Yes |

## Testing Notes

- All seven scenarios were submitted through the React frontend.
- The AI classification results were checked against the expected labels.
- High-urgency feedback was tested for Gmail alert delivery.
- The workflow error-handling path was also tested.
- The Groq model was restored to `openai/gpt-oss-120b` after error testing.

## Result

Record the actual result of each test before final submission. Do not mark a test as passed unless its expected behavior was verified.