# Cheapest Grok Imagine Video 1.5 API

Prices checked 2 Nov 2026.

Grok Imagine Video 1.5 on VidsLab is $0.04/s at 480p, $0.07/s at 720p, $0.13/s at 1080p.
That is 68% under the highest listed rate at 720p (Higgsfield, $0.2205, checked 1 Nov 2026).

## How the published rates compare

### Text to video

| Setting | VidsLab | Higgsfield | Fal | Sume |
| --- | --- | --- | --- | --- |
| 480p | $0.04 | $0.1225 | $0.08 | $0.08 |
| 720p | $0.07 | $0.2205 | $0.14 | $0.14 |
| 1080p | $0.13 | $0.392 | $0.25 | n/a |

- Higgsfield: https://higgsfield.ai/pricing, checked 2026-11-01
- Fal: https://fal.ai/models/xai/grok-imagine-video/v1.5/text-to-video, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02

## What a clip costs

| Length | 480p | 720p | 1080p |
| --- | --- | --- | --- |
| 5 seconds | $0.20 | $0.35 | $0.65 |
| 10 seconds | $0.40 | $0.70 | $1.30 |
| 15 seconds | $0.60 | $1.05 | $1.95 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"grok-imagine-video-1.5","input":{"prompt":"A product on a table","resolution":"480p","duration":1,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"grok-imagine-video-1.5","input":{"prompt":"A product on a table","resolution":"480p","duration":1,"aspect_ratio":"9:16"}}'
```

### How much does the Grok Imagine Video 1.5 API cost?

Grok Imagine Video 1.5 on VidsLab is $0.04/s at 480p, $0.07/s at 720p, $0.13/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Grok Imagine Video 1.5 price compare?

That is 68% under the highest listed rate at 720p (Higgsfield, $0.2205, checked 1 Nov 2026).

### How do I call the Grok Imagine Video 1.5 API?

Send POST /v1/estimate with the model id grok-imagine-video-1.5 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
