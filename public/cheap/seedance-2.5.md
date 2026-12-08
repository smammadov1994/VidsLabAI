# Cheapest Seedance 2.5 API

Prices checked 2 Nov 2026.

Seedance 2.5 on VidsLab is $0.09/s at 480p, $0.21/s at 720p, $0.52/s at 1080p.
That is 55% under the highest listed rate at 720p (Fal, $0.473, checked 2 Nov 2026).

## How the published rates compare

### Text to video

| Setting | VidsLab | Higgsfield | Fal | Kie | Sunra | Sume |
| --- | --- | --- | --- | --- | --- | --- |
| 480p | $0.09 | $0.147 | $0.2205 | $0.14 | $0.1028 | $0.1028 |
| 720p | $0.21 | $0.343 | $0.473 | $0.315 | $0.231 | $0.2312 |
| 1080p | $0.52 | $0.784 | $1.164 | $0.79 | n/a | $0.5686 |

- Higgsfield: https://higgsfield.ai/blog/seedance-2-5-pricing-2026, checked 2026-11-01
- Fal: https://fal.ai/models/bytedance/seedance-2.5/image-to-video, checked 2026-11-02
- Kie: https://kie.ai/blog/seedance-2-5-pricing, checked 2026-11-02
- Sunra: https://sunra.ai/api, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02

### Reference video

| Setting | VidsLab | Higgsfield | Kie |
| --- | --- | --- | --- |
| 480p | $0.059 | $0.147 | $0.085 |
| 720p | $0.15 | $0.343 | $0.19 |
| 1080p | $0.34 | $0.784 | $0.475 |

- Higgsfield: https://higgsfield.ai/blog/seedance-2-5-pricing-2026, checked 2026-11-01
- Kie: https://kie.ai/blog/seedance-2-5-pricing, checked 2026-11-02

## What a clip costs

| Length | 480p | 720p | 1080p |
| --- | --- | --- | --- |
| 5 seconds | $0.45 | $1.05 | $2.60 |
| 10 seconds | $0.90 | $2.10 | $5.20 |
| 15 seconds | $1.35 | $3.15 | $7.80 |

## Reference video

Billed on output plus reference video seconds. Pass extra.video_seconds on POST /v1/estimate for an exact quote; omit video (images only) to pay for output seconds only.

| Setting | VidsLab |
| --- | --- |
| 480p, reference video | $0.059 per second |
| 720p, reference video | $0.15 per second |
| 1080p, reference video | $0.34 per second |

## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.5","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.5","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'
```

### How much does the Seedance 2.5 API cost?

Seedance 2.5 on VidsLab is $0.09/s at 480p, $0.21/s at 720p, $0.52/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Seedance 2.5 price compare?

That is 55% under the highest listed rate at 720p (Fal, $0.473, checked 2 Nov 2026).

### How do I call the Seedance 2.5 API?

Send POST /v1/estimate with the model id seedance-2.5 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
