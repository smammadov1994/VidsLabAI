# Cheapest Nano Banana Pro API

Prices checked 2 Nov 2026.

Nano Banana Pro on VidsLab is $0.04/image at 1K, $0.04/image at 2K, $0.08/image at 4K.
That is 73% under the highest listed rate at 1K (Fal, $0.15, checked 2 Nov 2026).

## How the published rates compare

### Text to image

| Setting | VidsLab | Higgsfield | Fal | Kie | Sunra | Sume |
| --- | --- | --- | --- | --- | --- | --- |
| 1K | $0.04 | $0.098 | $0.15 | $0.09 | $0.1344 | $0.135 |
| 2K | $0.04 | $0.098 | $0.15 | $0.09 | n/a | $0.135 |
| 4K | $0.08 | $0.196 | $0.30 | $0.12 | n/a | $0.24 |

- Higgsfield: https://higgsfield.ai/pricing, checked 2026-11-01
- Fal: https://fal.ai/models/fal-ai/nano-banana-pro, checked 2026-11-02
- Kie: https://kie.ai/nano-banana-pro, checked 2026-11-02
- Sunra: https://sunra.ai/blog/introducing-sunra-mcp, checked 2026-11-02
- Sume: https://www.sume.com/sume-api/pricing, checked 2026-11-02



## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana-pro","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana-pro","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'
```

### How much does the Nano Banana Pro API cost?

Nano Banana Pro on VidsLab is $0.04/image at 1K, $0.04/image at 2K, $0.08/image at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Nano Banana Pro price compare?

That is 73% under the highest listed rate at 1K (Fal, $0.15, checked 2 Nov 2026).

### How do I call the Nano Banana Pro API?

Send POST /v1/estimate with the model id nano-banana-pro to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
