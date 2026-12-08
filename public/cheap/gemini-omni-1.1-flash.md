# Cheapest Gemini Omni 1.1 Flash API

Prices checked 1 Nov 2026.

Gemini Omni 1.1 Flash on VidsLab is $0.043/s at 360p, $0.071/s at 720p, $0.071/s at 1080p.
That is 51% under the highest listed rate at 720p (Higgsfield, $0.147, checked 1 Nov 2026).

## How the published rates compare

### Text to video

| Setting | VidsLab | Higgsfield |
| --- | --- | --- |
| 360p | $0.043 | $0.049 |
| 720p | $0.071 | $0.147 |
| 1080p | $0.071 | $0.2205 |

- Higgsfield: https://higgsfield.ai/pricing, checked 2026-11-01

## What a clip costs

| Length | 360p | 720p | 1080p |
| --- | --- | --- | --- |
| 5 seconds | $0.215 | $0.355 | $0.355 |
| 10 seconds | $0.43 | $0.71 | $0.71 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"gemini-omni-1.1-flash","input":{"prompt":"A product on a table","resolution":"360p","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"gemini-omni-1.1-flash","input":{"prompt":"A product on a table","resolution":"360p","aspect_ratio":"9:16"}}'
```

### How much does the Gemini Omni 1.1 Flash API cost?

Gemini Omni 1.1 Flash on VidsLab is $0.043/s at 360p, $0.071/s at 720p, $0.071/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Gemini Omni 1.1 Flash price compare?

That is 51% under the highest listed rate at 720p (Higgsfield, $0.147, checked 1 Nov 2026).

### How do I call the Gemini Omni 1.1 Flash API?

Send POST /v1/estimate with the model id gemini-omni-1.1-flash to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
