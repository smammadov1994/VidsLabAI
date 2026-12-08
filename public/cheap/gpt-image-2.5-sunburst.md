# Cheapest GPT Image 2.5 Sunburst API

Prices checked 2 Nov 2026.

GPT Image 2.5 Sunburst on VidsLab is $0.02/image at 1K, $0.02/image at 2K, $0.03/image at 4K.
That is 90% under the highest listed rate at 1K (Fal, $0.2107, checked 2 Nov 2026).

## How the published rates compare

### Text to image

| Setting | VidsLab | Fal |
| --- | --- | --- |
| 1K | $0.02 | $0.2107 |
| 2K | $0.02 | $0.2211 |
| 4K | $0.03 | $0.4003 |

- Fal: https://fal.ai/models/openai/gpt-image-2.5/sunburst/text-to-image, checked 2026-11-02



## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"gpt-image-2.5-sunburst","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"gpt-image-2.5-sunburst","input":{"prompt":"A product on a table","resolution":"1k","aspect_ratio":"9:16"}}'
```

### How much does the GPT Image 2.5 Sunburst API cost?

GPT Image 2.5 Sunburst on VidsLab is $0.02/image at 1K, $0.02/image at 2K, $0.03/image at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's GPT Image 2.5 Sunburst price compare?

That is 90% under the highest listed rate at 1K (Fal, $0.2107, checked 2 Nov 2026).

### How do I call the GPT Image 2.5 Sunburst API?

Send POST /v1/estimate with the model id gpt-image-2.5-sunburst to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
