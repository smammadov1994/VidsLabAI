# Vidra 3.0 API

Our own video model: a prompt with up to 30 reference images, 10 reference videos and 10 reference sounds, or a first and last frame · 480p to 4K · 4 to 30 s · native audio

| | |
| - | - |
| Model id | `vidra-3.0` |
| Maker | VidsLab |
| Kind | Video |
| Endpoint | `POST https://vidslab.ai/v1/generations` |
| Billed | per second of output, only when it succeeds |

## Pricing

| Option | Price |
| - | - |
| `480p` | $0.10 |
| `720p` | $0.23 |
| `1080p` | $0.57 |
| `2k` | $1.40 |
| `4k` | $1.54 |
| `480p+video_input` | $0.07 |
| `720p+video_input` | $0.14 |
| `1080p+video_input` | $0.34 |
| `2k+video_input` | $0.82 |
| `4k+video_input` | $0.91 |

## Video generation

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be vidra-3.0 |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | Yes |  | Up to 20,000 characters. What to make. |
| `input.resolution` | string | No | 480p | One of: 480p, 720p, 1080p, 2k, 4k. Output resolution. |
| `input.aspect_ratio` | string | No | Follows your input | One of: 16:9, 9:16, 1:1, 4:3, 3:4, 21:9, adaptive. Shape of the output. |
| `input.duration` | number | No | 4 | 4 to 30 seconds. Seconds of output. |
| `input.generate_audio` | boolean | No | true | One of: true, false. Ask for sound where the model makes it. |
| `input.images` | array of files | No |  | Up to 30 files: JPEG, PNG or WEBP, up to 20 MB. Reference images. A first frame or main reference goes first. |
| `input.image_mode` | string | No | reference | One of: first_frame, reference. The page sends reference: every image is a reference. first_frame opens the video on images[0] (no videos or audio then). |
| `input.videos` | array of files | No |  | Up to 10 files: MP4 or MOV, up to 100 MB, 2 to 15 s each, 30 s together (0.4 MP to 8.3 MP). More reference clips, after video. Their seconds are billed too. |
| `input.audios` | array of files | No |  | Up to 10 files: MP3 or WAV, up to 15 MB, 2 to 15 s each, 30 s together. Reference sounds: music, a voice or a beat to follow. |
| `input.seed` | integer | No |  | A whole number. Repeatable results where the model supports it. |
| `input.extra` | object | No |  | Up to 8 KB as JSON. To price the call on the reference clips' real length, send video_seconds: all of them together, in whole seconds (the page does this for you). |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "vidra-3.0",
  "input": {
    "prompt": "A slow push-in on the product in @Image 1",
    "resolution": "480p",
    "aspect_ratio": "adaptive",
    "duration": 5,
    "generate_audio": true,
    "images": [
      "https://example.com/reference-1.jpg"
    ],
    "image_mode": "reference"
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
        "model": "vidra-3.0",
        "input": {
            "prompt": "A slow push-in on the product in @Image 1",
            "resolution": "480p",
            "aspect_ratio": "adaptive",
            "duration": 5,
            "generate_audio": True,
            "images": [
                "https://example.com/reference-1.jpg",
            ],
            "image_mode": "reference",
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
    model: "vidra-3.0",
    input: {
      prompt: "A slow push-in on the product in @Image 1",
      resolution: "480p",
      aspect_ratio: "adaptive",
      duration: 5,
      generate_audio: true,
      images: [
        "https://example.com/reference-1.jpg",
      ],
      image_mode: "reference",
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
		"model": "vidra-3.0",
		"input": map[string]any{
			"prompt": "A slow push-in on the product in @Image 1",
			"resolution": "480p",
			"aspect_ratio": "adaptive",
			"duration": 5,
			"generate_audio": true,
			"images": []any{
				"https://example.com/reference-1.jpg",
			},
			"image_mode": "reference",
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
              "model": "vidra-3.0",
              "input": {
                "prompt": "A slow push-in on the product in @Image 1",
                "resolution": "480p",
                "aspect_ratio": "adaptive",
                "duration": 5,
                "generate_audio": true,
                "images": [
                  "https://example.com/reference-1.jpg"
                ],
                "image_mode": "reference"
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
    'model' => 'vidra-3.0',
    'input' => [
        'prompt' => 'A slow push-in on the product in @Image 1',
        'resolution' => '480p',
        'aspect_ratio' => 'adaptive',
        'duration' => 5,
        'generate_audio' => true,
        'images' => [
            'https://example.com/reference-1.jpg',
        ],
        'image_mode' => 'reference',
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
      "model": "vidra-3.0",
      "input": {
        "prompt": "A slow push-in on the product in @Image 1",
        "resolution": "480p",
        "aspect_ratio": "adaptive",
        "duration": 5,
        "generate_audio": true,
        "images": [
          "https://example.com/reference-1.jpg"
        ],
        "image_mode": "reference"
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "vidra-3.0",
  "input": {
    "prompt": "A slow push-in on the product in @Image 1",
    "resolution": "480p",
    "aspect_ratio": "adaptive",
    "duration": 5,
    "generate_audio": true,
    "images": [
      "https://example.com/reference-1.jpg"
    ],
    "image_mode": "reference"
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
    "model": "vidra-3.0",
    "variant": "480p",
    "units": 5,
    "price_usd": 0.5,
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
