# Cheapest Seedance 2.0 Fast API

Prices checked 2 Nov 2026.

Seedance 2.0 Fast on VidsLab is $0.05/s at 480p, $0.11/s at 720p.
That is 54% under the highest listed rate at 720p (Fal, $0.2419, checked 2 Nov 2026).

## How the published rates compare

### Text to video

| Setting | VidsLab | Higgsfield | Fal | Kie | Sume |
| --- | --- | --- | --- | --- | --- |
| 480p | $0.05 | n/a | n/a | $0.0585 | $0.0572 |
| 720p | $0.11 | $0.1715 | $0.2419 | $0.124 | $0.1231 |

- Higgsfield: https://higgsfield.ai/blog/seedance-2-0-pricing-2026, checked 2026-11-02
- Fal: https://fal.ai/models/bytedance/seedance-2.0/fast/text-to-video, checked 2026-11-02
- Kie: https://kie.ai/pricing, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02

## What a clip costs

| Length | 480p | 720p |
| --- | --- | --- |
| 5 seconds | $0.25 | $0.55 |
| 10 seconds | $0.50 | $1.10 |
| 15 seconds | $0.75 | $1.65 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0-fast","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0-fast","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'
```

### How much does the Seedance 2.0 Fast API cost?

Seedance 2.0 Fast on VidsLab is $0.05/s at 480p, $0.11/s at 720p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Seedance 2.0 Fast price compare?

That is 54% under the highest listed rate at 720p (Fal, $0.2419, checked 2 Nov 2026).

### How do I call the Seedance 2.0 Fast API?

Send POST /v1/estimate with the model id seedance-2.0-fast to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
