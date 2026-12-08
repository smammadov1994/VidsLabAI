# Cheapest Wan 3.0 API

Prices checked 2 Nov 2026.

Wan 3.0 on VidsLab is $0.04/s at 480p, $0.07/s at 720p, $0.14/s at 1080p.
That is 30% under the highest listed rate at 720p (Fal, $0.10, checked 2 Nov 2026).

## How the published rates compare

### Text to video

| Setting | VidsLab | Higgsfield | Fal | Sunra | Sume |
| --- | --- | --- | --- | --- | --- |
| 480p | $0.04 | n/a | $0.05 | $0.10 | $0.05 |
| 720p | $0.07 | $0.0858 | $0.10 | $0.10 | $0.10 |
| 1080p | $0.14 | n/a | $0.20 | $0.20 | $0.20 |

- Higgsfield: https://higgsfield.ai/pricing, checked 2026-11-01
- Fal: https://fal.ai/models/alibaba/wan-3.0/text-to-video, checked 2026-11-02
- Sunra: https://sunra.ai/api/models, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02

## What a clip costs

| Length | 480p | 720p | 1080p |
| --- | --- | --- | --- |
| 5 seconds | $0.20 | $0.35 | $0.70 |
| 10 seconds | $0.40 | $0.70 | $1.40 |
| 15 seconds | $0.60 | $1.05 | $2.10 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"wan-3.0","input":{"prompt":"A product on a table","resolution":"480p","duration":2,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"wan-3.0","input":{"prompt":"A product on a table","resolution":"480p","duration":2,"aspect_ratio":"9:16"}}'
```

### How much does the Wan 3.0 API cost?

Wan 3.0 on VidsLab is $0.04/s at 480p, $0.07/s at 720p, $0.14/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Wan 3.0 price compare?

That is 30% under the highest listed rate at 720p (Fal, $0.10, checked 2 Nov 2026).

### How do I call the Wan 3.0 API?

Send POST /v1/estimate with the model id wan-3.0 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
