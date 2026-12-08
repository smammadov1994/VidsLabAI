# Flux 3 Upscale API

Upscales a video (up to 20 s, up to 2560x1440 in) to 1080p, 2K or 4K with Flux 3 detail, in precise or creative mode (1.5x to 3x). Priced per second of video.

| | |
| - | - |
| Model id | `flux-3-upscale` |
| Maker | Black Forest Labs |
| Kind | Video |
| Endpoint | `POST https://vidslab.ai/v1/generations` |
| Billed | per second of output, only when it succeeds |

## Pricing

| Option | Price |
| - | - |
| `1080p` | $0.08 |
| `2k` | $0.14 |
| `4k` | $0.32 |
| `1080p+creative` | $0.12 |
| `2k+creative` | $0.20 |
| `4k+creative` | $0.45 |

## Upscale

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be flux-3-upscale |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | No |  | Up to 20,000 characters. What to make. |
| `input.resolution` | string | No | 1080p | One of: 1080p, 2k, 4k. Output resolution. |
| `input.quality` | string | No | precise | One of: precise, creative. Quality tier. |
| `input.duration` | number | Yes |  | 1 to 20 seconds. At least as long as your video.. Seconds of output. |
| `input.video` | file | Yes |  | 1 file. A reference or source clip. |
| `input.extra` | object | No |  | upscale_factor: 1.5 to 3. Optional upscale multiplier (extra.upscale_factor, 1.5 to 3); capped to the chosen resolution. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "flux-3-upscale",
  "input": {
    "resolution": "1080p",
    "quality": "precise",
    "duration": 5,
    "video": "https://example.com/clip.mp4"
  }
}'
```

```python Python
import os
import uuid

import requests

response = requests.post(
    "https://vidslab.ai/v1/generations",
    headers={
        "Authorization": f"Bearer {os.environ['VIDSLAB_API_KEY']}",
        "Idempotency-Key": str(uuid.uuid4()),
    },
    json={
        "model": "flux-3-upscale",
        "input": {
            "resolution": "1080p",
            "quality": "precise",
            "duration": 5,
            "video": "https://example.com/clip.mp4",
        },
    },
)
response.raise_for_status()
generation = response.json()["data"]
print(generation["id"], generation["status"])
```

```javascript JavaScript
const response = await fetch("https://vidslab.ai/v1/generations", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.VIDSLAB_API_KEY}`,
    "Content-Type": "application/json",
    "Idempotency-Key": crypto.randomUUID(),
  },
  body: JSON.stringify({
    model: "flux-3-upscale",
    input: {
      resolution: "1080p",
      quality: "precise",
      duration: 5,
      video: "https://example.com/clip.mp4",
    },
  }),
});
if (!response.ok) throw new Error((await response.json()).error.message);
const { data: generation } = await response.json();
console.dir(generation);
```

```go Go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]any{
		"model": "flux-3-upscale",
		"input": map[string]any{
			"resolution": "1080p",
			"quality": "precise",
			"duration": 5,
			"video": "https://example.com/clip.mp4",
		},
	})

	req, _ := http.NewRequest("POST", "https://vidslab.ai/v1/generations", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VIDSLAB_API_KEY"))
	req.Header.Set("Content-Type", "application/json")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()
	out, _ := io.ReadAll(res.Body)
	fmt.Println(res.StatusCode, string(out))
}
```

```java Java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.UUID;

public class Main {
    public static void main(String[] args) throws Exception {
        String body = """
            {
              "model": "flux-3-upscale",
              "input": {
                "resolution": "1080p",
                "quality": "precise",
                "duration": 5,
                "video": "https://example.com/clip.mp4"
              }
            }
            """;

        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("https://vidslab.ai/v1/generations"))
            .header("Authorization", "Bearer " + System.getenv("VIDSLAB_API_KEY"))
            .header("Content-Type", "application/json")
            .header("Idempotency-Key", UUID.randomUUID().toString())
            .POST(HttpRequest.BodyPublishers.ofString(body))
            .build();

        HttpResponse<String> response = HttpClient.newHttpClient()
            .send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.statusCode() + " " + response.body());
    }
}
```

```php PHP
<?php
$body = [
    'model' => 'flux-3-upscale',
    'input' => [
        'resolution' => '1080p',
        'quality' => 'precise',
        'duration' => 5,
        'video' => 'https://example.com/clip.mp4',
    ],
];

$ch = curl_init('https://vidslab.ai/v1/generations');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . getenv('VIDSLAB_API_KEY'),
        'Content-Type: application/json',
        'Idempotency-Key: ' . bin2hex(random_bytes(16)),
    ],
    CURLOPT_POSTFIELDS => json_encode($body),
]);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

```csharp C#
using System.Net.Http.Headers;
using System.Text;

using var client = new HttpClient();
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("VIDSLAB_API_KEY"));
client.DefaultRequestHeaders.Add("Idempotency-Key", Guid.NewGuid().ToString());

var body = """
    {
      "model": "flux-3-upscale",
      "input": {
        "resolution": "1080p",
        "quality": "precise",
        "duration": 5,
        "video": "https://example.com/clip.mp4"
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "flux-3-upscale",
  "input": {
    "resolution": "1080p",
    "quality": "precise",
    "duration": 5,
    "video": "https://example.com/clip.mp4"
  }
}
```

Response (202):

```json
{
  "data": {
    "id": "gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "object": "generation",
    "status": "queued",
    "model": "flux-3-upscale",
    "variant": "1080p",
    "units": 5,
    "price_usd": 0.4,
    "outputs": [],
    "created_at": "2026-11-01T18:04:11.000Z",
    "status_url": "/v1/generations/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "result_url": "/v1/jobs/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c/result"
  }
}
```

## Errors

| Status | Code | When |
| - | - | - |
| 400 | `invalid_input` | A field this model does not take, a value that is not allowed, or a required field left out. The message names it. |
| 401 | `unauthorized` | The key is missing, unknown or revoked. |
| 422 | `max_cost_exceeded` | No route can run the call for max_cost_usd or less. Nothing is held. |
| 429 | `api_wallet_exhausted` | The balance has no room for this price. Add credit. |
| 429 | `rate_limited` | This account started 200 generations in the last 10 seconds. Not queued: wait for Retry-After, then send it again. |
| 503 | `api_wallet_reconciliation_required` | The balance is held for a billing review. Contact support; do not retry until it is cleared. |

Poll `GET https://vidslab.ai/v1/generations/{id}` until `status` is `succeeded` or `failed`. Docs: https://vidslab.ai/docs/get-the-result.md
