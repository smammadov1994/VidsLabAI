# Cheapest Nano Banana 2.1 API

Prices checked 2 Nov 2026.

Nano Banana 2.1 on VidsLab is $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K.
That is 25% under the highest listed rate at 1K (Sunra, $0.04, checked 2 Nov 2026).

## How the published rates compare

### Text to image

| Setting | VidsLab | Sunra | Sume |
| --- | --- | --- | --- |
| 1K | $0.03 | $0.04 | $0.0336 |
| 2K | $0.03 | $0.05 | $0.0504 |
| 4K | $0.04 | $0.08 | $0.1134 |

- Sunra: https://sunra.ai/api/models, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02



## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana-2.1","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana-2.1","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'
```

### How much does the Nano Banana 2.1 API cost?

Nano Banana 2.1 on VidsLab is $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Nano Banana 2.1 price compare?

That is 25% under the highest listed rate at 1K (Sunra, $0.04, checked 2 Nov 2026).

### How do I call the Nano Banana 2.1 API?

Send POST /v1/estimate with the model id nano-banana-2.1 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
