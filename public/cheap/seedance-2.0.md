# Cheapest Seedance 2.0 API

Prices checked 2 Nov 2026.

Seedance 2.0 on VidsLab is $0.08/s at 480p, $0.15/s at 720p, $0.40/s at 1080p, $0.83/s at 4K.
That is 50% under the highest listed rate at 720p (Fal, $0.3034, checked 2 Nov 2026).

## How the published rates compare

### Text to video

| Setting | VidsLab | Higgsfield | Fal | Kie |
| --- | --- | --- | --- | --- |
| 480p | $0.08 | n/a | n/a | $0.095 |
| 720p | $0.15 | $0.294 | $0.3034 | $0.205 |
| 1080p | $0.40 | $0.588 | $0.682 | $0.51 |
| 4K | $0.83 | $1.274 | n/a | $1.04 |

- Higgsfield: https://higgsfield.ai/blog/seedance-2-0-pricing-2026, checked 2026-11-02
- Fal: https://fal.ai/models/bytedance/seedance-2.0/text-to-video, checked 2026-11-02
- Kie: https://kie.ai/pricing, checked 2026-11-02

## What a clip costs

| Length | 480p | 720p | 1080p | 4K |
| --- | --- | --- | --- | --- |
| 5 seconds | $0.40 | $0.75 | $2.00 | $4.15 |
| 10 seconds | $0.80 | $1.50 | $4.00 | $8.30 |
| 15 seconds | $1.20 | $2.25 | $6.00 | $12.45 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'
```

### How much does the Seedance 2.0 API cost?

Seedance 2.0 on VidsLab is $0.08/s at 480p, $0.15/s at 720p, $0.40/s at 1080p, $0.83/s at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Seedance 2.0 price compare?

That is 50% under the highest listed rate at 720p (Fal, $0.3034, checked 2 Nov 2026).

### How do I call the Seedance 2.0 API?

Send POST /v1/estimate with the model id seedance-2.0 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
