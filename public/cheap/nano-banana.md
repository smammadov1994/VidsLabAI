# Cheapest Nano Banana API

Prices checked 2 Nov 2026.

Nano Banana on VidsLab is $0.03/image at Any setting.
That is 25% under the highest listed rate at Any size (Sunra, $0.04, checked 2 Nov 2026).

## How the published rates compare

### Text to image

| Setting | VidsLab | Fal | Sunra | Sume |
| --- | --- | --- | --- | --- |
| Any size | $0.03 | $0.0398 | $0.04 | $0.039 |

- Fal: https://fal.ai/models/fal-ai/nano-banana, checked 2026-11-02
- Sunra: https://sunra.ai/api/models, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02



## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana","input":{"prompt":"A product on a table","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana","input":{"prompt":"A product on a table","aspect_ratio":"9:16"}}'
```

### How much does the Nano Banana API cost?

Nano Banana on VidsLab is $0.03/image at Any setting. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Nano Banana price compare?

That is 25% under the highest listed rate at Any size (Sunra, $0.04, checked 2 Nov 2026).

### How do I call the Nano Banana API?

Send POST /v1/estimate with the model id nano-banana to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
