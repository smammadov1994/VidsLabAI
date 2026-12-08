# Price it first

`POST /v1/generations/quote` takes the same body as a submit and answers with what it would cost. It is free: nothing is created and nothing is held. Quote the exact request, then pass the quote as `max_cost_usd`.

A text model has no quote: `POST /v1/chat/completions` is paid by the token, at the prices on `GET /v1/models?kind=text`. `max_tokens` is its cap, and a lower one holds less. See [Text models](https://vidslab.ai/docs/text-models#what-a-call-costs).

```bash cURL
curl -s -X POST https://vidslab.ai/v1/generations/quote \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "seedance-2.5",
    "input": { "resolution": "720p", "duration": 5, "aspect_ratio": "9:16" }
  }'
```

```python Python
import os, requests

r = requests.post(
    "https://vidslab.ai/v1/generations/quote",
    headers={"Authorization": f"Bearer {os.environ['VIDSLAB_API_KEY']}"},
    json={
        "model": "seedance-2.5",
        "input": {"resolution": "720p", "duration": 5, "aspect_ratio": "9:16"},
    },
)
quote = r.json()["data"]
print(quote["quoted_usd"], quote["enough_credit"])
```

```js JavaScript
const res = await fetch("https://vidslab.ai/v1/generations/quote", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.VIDSLAB_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "seedance-2.5",
    input: { resolution: "720p", duration: 5, aspect_ratio: "9:16" },
  }),
});
const { data: quote } = await res.json();
console.log(quote.quoted_usd, quote.enough_credit);
```

```json
{
  "data": {
    "object": "quote",
    "model": "seedance-2.5",
    "variant": "720p",
    "unit": "per_second",
    "units": 5,
    "price_usd": 1.05,
    "quoted_usd": 1.05,
    "reserved_usd": 1.05,
    "estimated_seconds": 90,
    "available_usd": 25,
    "enough_credit": true
  }
}
```

| Field | Type | What it is |
| - | - | - |
| `quoted_usd` | number | The listed price: what a success is charged, unless a backup route has to finish it (then up to `reserved_usd`). |
| `reserved_usd` | number | What a submit would hold on your balance while it runs: the most the call can cost if a backup route runs it (or `quoted_usd` when your balance has room for that only). Only the route that finishes is charged; the rest is released. |
| `price_note` | string | Only when `reserved_usd` is above `quoted_usd`: why, in words (a backup route may finish the call at its own, higher price). `POST /v1/estimate` says the same with `up_to_usd`. |
| `estimated_seconds` | number | How long this call is expected to take: about the 90th percentile of recent finished jobs of the model at the same resolution, scaled to the call's length (a 30-second clip is estimated as one, not as a typical call). Compare it with `max_wait_s`. It is an estimate, never a limit: a job that runs longer keeps running. |
| `available_usd` | number | What your balance can spend now. |
| `enough_credit` | boolean | Whether `available_usd` covers `quoted_usd`, so the call can start. |
| `variant`, `unit`, `units` | | The priced option, what one unit is, and how many units the request counts. See [Model list](https://vidslab.ai/docs/model-list#units). |
| `assumed_video_seconds` | number | Only on `+video_input` quotes when `extra.video_seconds` was omitted: how many reference video seconds the quote assumed. Send `extra.video_seconds` for the clip's real length. |
| `note` | string | Plain-English billing note when applicable (for example, how reference video seconds or `duration_must_cover` are counted). |

Content fields (`prompt`, `audio`) may be left out when they do not affect the price. Sending a reference `video` (or `videos`) switches a model with `+video_input` pricing to that rate and adds the clip's seconds to `units`: pass `extra.video_seconds` for an exact quote, otherwise the quote assumes each reference clip is as long as the output (on a real run you are charged for the measured length, subject to any `reference_billing` minimum). If you only need text or images, leave `video` out so you pay for output seconds only. On models with `picture_prices`, sending `images` also affects the price. A request the model would refuse answers the same `400` or `422` as a submit.

## Wholesale accounts

On an account with wholesale switched on, the quote (and `POST /v1/estimate` sent with a key) carries the same `wholesale` block as a [generation](https://vidslab.ai/docs/generation-object#wholesale-accounts), next to `price_usd`, at your rate now:

```json
{ "price_usd": 0.9975, "wholesale": { "list_price_usd": 1.05, "discount_pct": 5, "saved_usd": 0.0525 } }
```

`list_price_usd - saved_usd = price_usd`, exact to the micro-dollar. Other accounts never get the field, and an estimate without a key never carries it.

## No key yet

`POST /v1/estimate` answers the same price without a key and without your balance. Free, and rate limited per address.

```bash cURL
curl -s -X POST https://vidslab.ai/v1/estimate \
  -H "Content-Type: application/json" \
  -d '{"model": "gpt-image-2", "input": {"resolution": "1k", "n": 1}}'
```

```json
{ "data": { "model": "gpt-image-2", "variant": "1k", "unit": "per_image", "units": 1, "price_usd": 0.03 } }
```
