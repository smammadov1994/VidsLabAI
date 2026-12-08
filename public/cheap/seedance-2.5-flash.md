# Cheapest Seedance 2.5 Flash API

Prices checked 2 Nov 2026.

Seedance 2.5 Flash on VidsLab is $0.085/s at 480p, $0.185/s at 720p.
We don't have another platform's price for this model yet.


## What a clip costs

| Length | 480p | 720p |
| --- | --- | --- |
| 5 seconds | $0.425 | $0.925 |
| 10 seconds | $0.85 | $1.85 |
| 15 seconds | $1.275 | $2.775 |

## Reference video

Billed on output plus reference video seconds. Pass extra.video_seconds on POST /v1/estimate for an exact quote; omit video (images only) to pay for output seconds only.

| Setting | VidsLab |
| --- | --- |
| 480p, reference video | $0.053 per second |
| 720p, reference video | $0.109 per second |

## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.5-flash","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.5-flash","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'
```

### How much does the Seedance 2.5 Flash API cost?

Seedance 2.5 Flash on VidsLab is $0.085/s at 480p, $0.185/s at 720p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Seedance 2.5 Flash price compare?

We don't have another platform's price for this model yet.

### How do I call the Seedance 2.5 Flash API?

Send POST /v1/estimate with the model id seedance-2.5-flash to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
