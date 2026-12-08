# Cheapest MiniMax H3 API

Prices checked 2 Nov 2026.

MiniMax H3 on VidsLab is $0.045/s at 768p, $0.08/s at 2K.
That is 16% under the highest listed rate at 768p (Fal, $0.06, checked 2 Nov 2026).

## How the published rates compare

### Reference video

| Setting | VidsLab | Higgsfield | Fal |
| --- | --- | --- | --- |
| 768p | $0.05 | n/a | $0.06 |
| 2K | $0.08 | $0.196 | $0.13 |

- Higgsfield: https://higgsfield.ai/blog/minimax-h3-higgsfield, checked 2026-11-02
- Fal: https://fal.ai/models/minimax/h3/reference-to-video, checked 2026-11-02

## What a clip costs

| Length | 768p | 2K |
| --- | --- | --- |
| 5 seconds | $0.225 | $0.40 |
| 10 seconds | $0.45 | $0.80 |
| 15 seconds | $0.675 | $1.20 |

## Reference video

Billed on output plus reference video seconds. Pass extra.video_seconds on POST /v1/estimate for an exact quote; omit video (images only) to pay for output seconds only.

| Setting | VidsLab |
| --- | --- |
| 768p, reference video | $0.05 per second |
| 2K, reference video | $0.08 per second |

## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"minimax-h3","input":{"prompt":"A product on a table","resolution":"768p","duration":4,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"minimax-h3","input":{"prompt":"A product on a table","resolution":"768p","duration":4,"aspect_ratio":"9:16"}}'
```

### How much does the MiniMax H3 API cost?

MiniMax H3 on VidsLab is $0.045/s at 768p, $0.08/s at 2K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's MiniMax H3 price compare?

That is 16% under the highest listed rate at 768p (Fal, $0.06, checked 2 Nov 2026).

### How do I call the MiniMax H3 API?

Send POST /v1/estimate with the model id minimax-h3 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
