# Balance

`GET /v1/balance` returns what your API balance can spend now. Free, read only, any key.

```bash cURL
curl -s https://vidslab.ai/v1/balance \
  -H "Authorization: Bearer $VIDSLAB_API_KEY"
```

```python Python
import os, requests

r = requests.get(
    "https://vidslab.ai/v1/balance",
    headers={"Authorization": f"Bearer {os.environ['VIDSLAB_API_KEY']}"},
)
print(r.json()["data"]["available_usd"])
```

```js JavaScript
const res = await fetch("https://vidslab.ai/v1/balance", {
  headers: { Authorization: `Bearer ${process.env.VIDSLAB_API_KEY}` },
});
console.log((await res.json()).data.available_usd);
```

```json
{
  "data": {
    "object": "balance",
    "available_cents": 2500,
    "available_usd": 25,
    "balance_cents": 3000,
    "monthly_credit_remaining_cents": 0,
    "held_cents": 500,
    "resets_at": null,
    "deposits_paused": false
  }
}
```

| Field | Type | What it is |
| - | - | - |
| `available_cents`, `available_usd` | number | What you can spend now: balance plus monthly credit left, minus what running generations and text calls have reserved. |
| `balance_cents` | integer | The credit you added. |
| `monthly_credit_remaining_cents` | integer | Included monthly credit left, spent first. It resets on `resets_at`. |
| `held_cents` | integer | Reserved by generations and text calls that are still running. |
| `resets_at` | string or null | When the included monthly credit resets (UTC). |
| `deposits_paused` | boolean | `true` while adding credit is paused for a short time: buying credit answers `503 deposits_paused` and auto-reload waits. Your balance still spends as usual. |

100 credits are $1: `available_cents` of 2500 is $25.00, or 2,500 credits.
