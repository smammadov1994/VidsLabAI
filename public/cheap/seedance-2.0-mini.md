# Cheapest Seedance 2.0 Mini API

Prices checked 2 Nov 2026.

Seedance 2.0 Mini on VidsLab is $0.03/s at 480p, $0.05/s at 720p.
That is 67% under the highest listed rate at 720p (Fal, $0.1547, checked 2 Nov 2026).

## How the published rates compare

### Text to video

| Setting | VidsLab | Higgsfield | Fal | Sume |
| --- | --- | --- | --- | --- |
| 480p | $0.03 | $0.049 | $0.0721 | $0.04 |
| 720p | $0.05 | $0.1225 | $0.1547 | $0.08 |

- Higgsfield: https://higgsfield.ai/blog/seedance-2-0-pricing-2026, checked 2026-11-02
- Fal: https://fal.ai/models/bytedance/seedance-2.0/mini/text-to-video, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02

## What a clip costs

| Length | 480p | 720p |
| --- | --- | --- |
| 5 seconds | $0.15 | $0.25 |
| 10 seconds | $0.30 | $0.50 |
| 15 seconds | $0.45 | $0.75 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0-mini","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0-mini","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'
```

### How much does the Seedance 2.0 Mini API cost?

Seedance 2.0 Mini on VidsLab is $0.03/s at 480p, $0.05/s at 720p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Seedance 2.0 Mini price compare?

That is 67% under the highest listed rate at 720p (Fal, $0.1547, checked 2 Nov 2026).

### How do I call the Seedance 2.0 Mini API?

Send POST /v1/estimate with the model id seedance-2.0-mini to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
