# Cheapest Seedream 5.0 Pro API

Prices checked 2 Nov 2026.

Seedream 5.0 Pro on VidsLab is $0.04/image at 1K, $0.04/image at 1.5K, $0.04/image at 2K.
That is 40% under the highest listed rate at 1K (Fal, $0.0675, checked 2 Nov 2026).

## How the published rates compare

### Text to image

| Setting | VidsLab | Higgsfield | Fal | Sunra | Sume |
| --- | --- | --- | --- | --- | --- |
| 1K | $0.04 | n/a | $0.0675 | $0.045 | $0.045 |
| 1.5K | $0.04 | n/a | $0.0675 | n/a | n/a |
| 2K | $0.04 | $0.147 | $0.135 | $0.09 | $0.09 |

- Higgsfield: https://higgsfield.ai/blog/photo-to-ai-video, checked 2026-11-02
- Fal: https://fal.ai/models/bytedance/seedream/v5/pro/text-to-image, checked 2026-11-02
- Sunra: https://sunra.ai/api/models, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02



## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"seedream-5.0-pro","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"seedream-5.0-pro","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'
```

### How much does the Seedream 5.0 Pro API cost?

Seedream 5.0 Pro on VidsLab is $0.04/image at 1K, $0.04/image at 1.5K, $0.04/image at 2K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Seedream 5.0 Pro price compare?

That is 40% under the highest listed rate at 1K (Fal, $0.0675, checked 2 Nov 2026).

### How do I call the Seedream 5.0 Pro API?

Send POST /v1/estimate with the model id seedream-5.0-pro to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
