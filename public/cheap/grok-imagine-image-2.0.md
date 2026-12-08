# Cheapest Grok Imagine Image 2.0 API

Prices checked 2 Nov 2026.

Grok Imagine Image 2.0 on VidsLab is $0.02/image at 1K, $0.02/image at 1.5K, $0.02/image at 2K.
That is 67% under the highest listed rate at 1K (Higgsfield, $0.0613, checked 1 Nov 2026).

## How the published rates compare

### Text to image

| Setting | VidsLab | Higgsfield | Fal | Sunra |
| --- | --- | --- | --- | --- |
| 1K | $0.02 | $0.0613 | $0.06 | $0.06 |
| 2K | $0.02 | $0.098 | $0.08 | n/a |

- Higgsfield: https://higgsfield.ai/pricing, checked 2026-11-01
- Fal: https://fal.ai/models/xai/grok-imagine-image/v2.0/text-to-image, checked 2026-11-02
- Sunra: https://sunra.ai/blog/introducing-sunra-mcp, checked 2026-11-02



## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"grok-imagine-image-2.0","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"grok-imagine-image-2.0","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'
```

### How much does the Grok Imagine Image 2.0 API cost?

Grok Imagine Image 2.0 on VidsLab is $0.02/image at 1K, $0.02/image at 1.5K, $0.02/image at 2K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Grok Imagine Image 2.0 price compare?

That is 67% under the highest listed rate at 1K (Higgsfield, $0.0613, checked 1 Nov 2026).

### How do I call the Grok Imagine Image 2.0 API?

Send POST /v1/estimate with the model id grok-imagine-image-2.0 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
