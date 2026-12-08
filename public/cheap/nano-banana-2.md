# Cheapest Nano Banana 2 API

Prices checked 2 Nov 2026.

Nano Banana 2 on VidsLab is $0.07/image at 0.5K, $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K.
That is 62% under the highest listed rate at 1K (Fal, $0.08, checked 2 Nov 2026).

## How the published rates compare

### Text to image

| Setting | VidsLab | Higgsfield | Fal | Kie | Sunra |
| --- | --- | --- | --- | --- | --- |
| 1K | $0.03 | $0.0735 | $0.08 | $0.04 | $0.0672 |
| 2K | $0.03 | $0.098 | $0.12 | $0.06 | n/a |
| 4K | $0.04 | $0.147 | $0.16 | $0.09 | n/a |

- Higgsfield: https://higgsfield.ai/pricing, checked 2026-11-01
- Fal: https://fal.ai/models/fal-ai/nano-banana-2, checked 2026-11-02
- Kie: https://kie.ai/nano-banana-2, checked 2026-11-02
- Sunra: https://sunra.ai/blog/introducing-sunra-mcp, checked 2026-11-02



## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana-2","input":{"prompt":"A product on a table","resolution":"0.5k","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"nano-banana-2","input":{"prompt":"A product on a table","resolution":"0.5k","aspect_ratio":"9:16"}}'
```

### How much does the Nano Banana 2 API cost?

Nano Banana 2 on VidsLab is $0.07/image at 0.5K, $0.03/image at 1K, $0.03/image at 2K, $0.04/image at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Nano Banana 2 price compare?

That is 62% under the highest listed rate at 1K (Fal, $0.08, checked 2 Nov 2026).

### How do I call the Nano Banana 2 API?

Send POST /v1/estimate with the model id nano-banana-2 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
