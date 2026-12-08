# Seed Audio 1.5 Translate API

ByteDance's video dubbing. Send a video where people speak English or Chinese and pick one of 30 languages: you get the same video back spoken in that language, in the speakers' own voices and timed to the original, plus the new sound on its own. The picture is not changed. You pay per second of video.

| | |
| - | - |
| Model id | `seed-audio-1.5-translate` |
| Maker | ByteDance |
| Kind | Video |
| Endpoint | `POST https://vidslab.ai/v1/generations` |
| Billed | per second of output, only when it succeeds |

## Pricing

| Option | Price |
| - | - |
| `*` | $0.0133 |

## Translate video

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be seed-audio-1.5-translate |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.duration` | number | Yes |  | 4 to 360 seconds. At least as long as your video.. Seconds of output. |
| `input.video` | file | Yes |  | 1 file. The video to speak in another language, with English or Chinese speech. Its seconds are billed: send its length as duration. |
| `input.extra` | object | Yes |  | target_language, one of: zh, en, ja, ko, de, fr, pt-BR, th, id, vi, ms, fil, it, ru, nl, pl, tr, sv, es-ES, es-MX, ar, pt-PT, fi, da, no, cs, hu, el, ro, hi. The language to speak the video in, as extra.target_language; extra.dialogue_enhancement (off, low, medium or high) lifts the voices over the background. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "seed-audio-1.5-translate",
  "input": {
    "duration": 5,
    "video": "https://example.com/clip.mp4",
    "extra": {
      "target_language": "es-MX"
    }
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
        "model": "seed-audio-1.5-translate",
        "input": {
            "duration": 5,
            "video": "https://example.com/clip.mp4",
            "extra": {
                "target_language": "es-MX",
            },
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
    model: "seed-audio-1.5-translate",
    input: {
      duration: 5,
      video: "https://example.com/clip.mp4",
      extra: {
        target_language: "es-MX",
      },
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
		"model": "seed-audio-1.5-translate",
		"input": map[string]any{
			"duration": 5,
			"video": "https://example.com/clip.mp4",
			"extra": map[string]any{
				"target_language": "es-MX",
			},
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
              "model": "seed-audio-1.5-translate",
              "input": {
                "duration": 5,
                "video": "https://example.com/clip.mp4",
                "extra": {
                  "target_language": "es-MX"
                }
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
    'model' => 'seed-audio-1.5-translate',
    'input' => [
        'duration' => 5,
        'video' => 'https://example.com/clip.mp4',
        'extra' => [
            'target_language' => 'es-MX',
        ],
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
      "model": "seed-audio-1.5-translate",
      "input": {
        "duration": 5,
        "video": "https://example.com/clip.mp4",
        "extra": {
          "target_language": "es-MX"
        }
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "seed-audio-1.5-translate",
  "input": {
    "duration": 5,
    "video": "https://example.com/clip.mp4",
    "extra": {
      "target_language": "es-MX"
    }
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
    "model": "seed-audio-1.5-translate",
    "variant": "*",
    "units": 5,
    "price_usd": 0.0667,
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
