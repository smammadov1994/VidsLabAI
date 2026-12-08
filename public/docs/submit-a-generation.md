# Submit a generation

`POST /v1/generations` answers at once with an id and the status `queued`. The work runs in the background: poll the id, then download the file. This is the whole flow.

```bash cURL
KEY=$(uuidgen)

ID=$(curl -s -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $KEY" \
  -d '{
    "model": "seedance-2.5",
    "input": {
      "prompt": "A slow push-in on a perfume bottle on wet black stone",
      "resolution": "720p",
      "duration": 5,
      "aspect_ratio": "9:16"
    },
    "max_cost_usd": 1.50
  }' | jq -r .data.id)

# Wait for it: one call, held open up to 60 s, answers as soon as it ends. A failed one is free; to retry, make a new key.
while true; do
  STATUS=$(curl -s "https://vidslab.ai/v1/generations/$ID?wait=60" \
    -H "Authorization: Bearer $VIDSLAB_API_KEY" | jq -r .data.status)
  echo "$STATUS"
  case "$STATUS" in succeeded|failed) break ;; esac
done

curl -sL https://vidslab.ai/v1/generations/$ID/content \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" -o out.mp4
```

```python Python
import os, uuid, requests

API = "https://vidslab.ai/v1"
HEADERS = {"Authorization": f"Bearer {os.environ['VIDSLAB_API_KEY']}"}

r = requests.post(
    f"{API}/generations",
    headers={**HEADERS, "Idempotency-Key": str(uuid.uuid4())},
    json={
        "model": "seedance-2.5",
        "input": {
            "prompt": "A slow push-in on a perfume bottle on wet black stone",
            "resolution": "720p",
            "duration": 5,
            "aspect_ratio": "9:16",
        },
        "max_cost_usd": 1.50,
    },
)
r.raise_for_status()
job = r.json()["data"]

# Wait for it: one call, held open up to 60 s, answers as soon as it ends. A failed one is free; to retry, make a new key.
while job["status"] in ("queued", "running"):
    job = requests.get(f"{API}/generations/{job['id']}", params={"wait": 60}, headers=HEADERS, timeout=90).json()["data"]

if job["status"] == "succeeded":
    file = requests.get(f"{API}/generations/{job['id']}/content", headers=HEADERS)
    open("out.mp4", "wb").write(file.content)
else:
    print(job["error"]["code"], job["error"]["message"])
```

```js JavaScript
import { writeFile } from "node:fs/promises";

const API = "https://vidslab.ai/v1";
const headers = { Authorization: `Bearer ${process.env.VIDSLAB_API_KEY}` };

const res = await fetch(`${API}/generations`, {
  method: "POST",
  headers: { ...headers, "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() },
  body: JSON.stringify({
    model: "seedance-2.5",
    input: {
      prompt: "A slow push-in on a perfume bottle on wet black stone",
      resolution: "720p",
      duration: 5,
      aspect_ratio: "9:16",
    },
    max_cost_usd: 1.5,
  }),
});
if (!res.ok) throw new Error((await res.json()).error.message);
let { data: job } = await res.json();

// Wait for it: one call, held open up to 60 s, answers as soon as it ends. A failed one is free; to retry, make a new key.
while (job.status === "queued" || job.status === "running") {
  job = (await (await fetch(`${API}/generations/${job.id}?wait=60`, { headers })).json()).data;
}

if (job.status === "succeeded") {
  const file = await fetch(`${API}/generations/${job.id}/content`, { headers });
  await writeFile("out.mp4", Buffer.from(await file.arrayBuffer()));
} else console.error(job.error.code, job.error.message);
```

The answer is `202` with the queued generation:

```json
{
  "data": {
    "id": "gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "object": "generation",
    "status": "queued",
    "model": "seedance-2.5",
    "variant": "720p",
    "units": 5,
    "price_usd": 1.05,
    "outputs": [],
    "created_at": "2026-11-01T18:04:11.000Z",
    "status_url": "/v1/generations/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "result_url": "/v1/jobs/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c/result"
  }
}
```

| Field | Type | Required | What it is |
| - | - | - | - |
| `model` | string | Yes | A model id from `GET /v1/models`. |
| `input` | object | Yes | The model's inputs, see [Input fields](https://vidslab.ai/docs/input-fields). A field the model does not list is refused, never ignored, except one it has stopped taking: that is ignored and named in `warnings`. |
| `max_cost_usd` | number | No | The most you will pay: a backup route dearer than this is never used, and set to the quote the call never costs more than the listed price. If nothing fits, the call answers `422 max_cost_exceeded` and nothing is held. Quote the exact request first and pass the quote. |
| `webhook_url` | string | No | An `https` URL (up to 2,000 characters) we POST to once the job succeeds or fails: `{"event": "generation.succeeded" | "generation.failed", "generation": {"id": "gen_...", "object": "generation", "status": "succeeded"}}`, the id and the status only. Use it when your app can receive a POST from the web; otherwise wait with `GET /v1/generations/{id}?wait=60`. A webhook is a nudge, not a signed message: read the generation with your key for its outputs. See [Get the result](https://vidslab.ai/docs/get-the-result). |
| `max_wait_s` | number | No | The longest you will wait, in seconds. A route expected to take longer is skipped, and no new route is tried once the time has passed. If no route fits, the call answers `422 max_wait_exceeded` and nothing is held. On a wholesale account it keeps working after you submit, as the latest moment the generation may start: one still waiting in our line then is tried on every route that can start it, each at its own price and never above what was reserved, and once started it runs to its end. If none can, it ends `failed` with `max_wait_exceeded` and nothing is charged. Our line has its own limit (10 minutes today): a longer `max_wait_s` gets its last try at that limit and then ends `failed` with `model_busy` or `all_routes_failed`, free. See [Statuses](https://vidslab.ai/docs/statuses#wholesale-accounts-your-place-in-the-line). |
| `route` | string | No | `auto` (default) picks the cheapest healthy route and fails over on its own. `route-1`, `route-2` or `route-3` starts from that place in the ranking. |

| Header | Required | What it is |
| - | - | - |
| `Authorization` | Yes | `Bearer vidslab_sk_...` |
| `Idempotency-Key` | Recommended | 8 to 100 characters of letters, digits and `_ : . -`; a UUID works. The same key returns the same generation and never holds or charges twice. A failed generation is final: to retry, send a new key. See [Rate limits](https://vidslab.ai/docs/rate-limits#idempotency). |

## What happens when you submit

1. The body is checked against the model's options and priced. A problem answers `400` or `422` at once and nothing is held.
2. The price is reserved on your balance. Without room for it the call answers `429 api_wallet_exhausted`.
3. The generation is stored as `queued` and the answer is `202`.

The answer carries `x-wallet-remaining-cents` (what you can still spend after the reservation) and `x-wallet-resets-at`. These routes answer the same as `POST /v1/generations`: `POST /v1/video-router/generate` and `POST /v1/image-router/generate`.
