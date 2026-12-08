# MiniMax H3 API

MiniMax's MiniMax H3: text to video, image to video, first and last frames and reference to video, up to 2K, with sound.

| | |
| - | - |
| Model id | `minimax-h3` |
| Maker | MiniMax |
| Kind | Video |
| Endpoint | `POST https://vidslab.ai/v1/generations` |
| Billed | per second of output, only when it succeeds |

## Pricing

| Option | Price |
| - | - |
| `768p` | $0.045 |
| `768p+video_input` | $0.05 |
| `2k` | $0.08 |
| `2k+video_input` | $0.08 |

## Text to video

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be minimax-h3 |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | Yes |  | Up to 7,000 characters. What to make. |
| `input.resolution` | string | No | 768p | One of: 768p, 2k. Output resolution. |
| `input.aspect_ratio` | string | No | 16:9 | One of: 16:9, 9:16, 1:1. Shape of the output. |
| `input.duration` | number | No | 4 | 4 to 15 seconds. Seconds of output. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "minimax-h3",
  "input": {
    "prompt": "A slow push-in on a perfume bottle on wet black stone",
    "resolution": "768p",
    "aspect_ratio": "16:9",
    "duration": 5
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
        "model": "minimax-h3",
        "input": {
            "prompt": "A slow push-in on a perfume bottle on wet black stone",
            "resolution": "768p",
            "aspect_ratio": "16:9",
            "duration": 5,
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
    model: "minimax-h3",
    input: {
      prompt: "A slow push-in on a perfume bottle on wet black stone",
      resolution: "768p",
      aspect_ratio: "16:9",
      duration: 5,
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
		"model": "minimax-h3",
		"input": map[string]any{
			"prompt": "A slow push-in on a perfume bottle on wet black stone",
			"resolution": "768p",
			"aspect_ratio": "16:9",
			"duration": 5,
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
              "model": "minimax-h3",
              "input": {
                "prompt": "A slow push-in on a perfume bottle on wet black stone",
                "resolution": "768p",
                "aspect_ratio": "16:9",
                "duration": 5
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
    'model' => 'minimax-h3',
    'input' => [
        'prompt' => 'A slow push-in on a perfume bottle on wet black stone',
        'resolution' => '768p',
        'aspect_ratio' => '16:9',
        'duration' => 5,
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
      "model": "minimax-h3",
      "input": {
        "prompt": "A slow push-in on a perfume bottle on wet black stone",
        "resolution": "768p",
        "aspect_ratio": "16:9",
        "duration": 5
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "minimax-h3",
  "input": {
    "prompt": "A slow push-in on a perfume bottle on wet black stone",
    "resolution": "768p",
    "aspect_ratio": "16:9",
    "duration": 5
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
    "model": "minimax-h3",
    "variant": "768p",
    "units": 5,
    "price_usd": 0.225,
    "outputs": [],
    "created_at": "2026-11-01T18:04:11.000Z",
    "status_url": "/v1/generations/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "result_url": "/v1/jobs/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c/result"
  }
}
```

## Image to video

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be minimax-h3 |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | Yes |  | Up to 7,000 characters. What to make. |
| `input.resolution` | string | No | 768p | One of: 768p, 2k. Output resolution. |
| `input.aspect_ratio` | string | No | Follows your input | One of: 16:9, 9:16, 1:1. Shape of the output. |
| `input.duration` | number | No | 4 | 4 to 15 seconds. Seconds of output. |
| `input.images` | array of files | Yes |  | Up to 9 files. Reference images. A first frame or main reference goes first. |
| `input.end_image` | file | No |  | 1 file. The last frame, for models that take one. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "minimax-h3",
  "input": {
    "prompt": "She smiles and lifts the cup",
    "resolution": "768p",
    "duration": 5,
    "images": [
      "https://example.com/start.jpg"
    ]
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
        "model": "minimax-h3",
        "input": {
            "prompt": "She smiles and lifts the cup",
            "resolution": "768p",
            "duration": 5,
            "images": [
                "https://example.com/start.jpg",
            ],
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
    model: "minimax-h3",
    input: {
      prompt: "She smiles and lifts the cup",
      resolution: "768p",
      duration: 5,
      images: [
        "https://example.com/start.jpg",
      ],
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
		"model": "minimax-h3",
		"input": map[string]any{
			"prompt": "She smiles and lifts the cup",
			"resolution": "768p",
			"duration": 5,
			"images": []any{
				"https://example.com/start.jpg",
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
              "model": "minimax-h3",
              "input": {
                "prompt": "She smiles and lifts the cup",
                "resolution": "768p",
                "duration": 5,
                "images": [
                  "https://example.com/start.jpg"
                ]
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
    'model' => 'minimax-h3',
    'input' => [
        'prompt' => 'She smiles and lifts the cup',
        'resolution' => '768p',
        'duration' => 5,
        'images' => [
            'https://example.com/start.jpg',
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
      "model": "minimax-h3",
      "input": {
        "prompt": "She smiles and lifts the cup",
        "resolution": "768p",
        "duration": 5,
        "images": [
          "https://example.com/start.jpg"
        ]
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "minimax-h3",
  "input": {
    "prompt": "She smiles and lifts the cup",
    "resolution": "768p",
    "duration": 5,
    "images": [
      "https://example.com/start.jpg"
    ]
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
    "model": "minimax-h3",
    "variant": "768p",
    "units": 5,
    "price_usd": 0.225,
    "outputs": [],
    "created_at": "2026-11-01T18:04:11.000Z",
    "status_url": "/v1/generations/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "result_url": "/v1/jobs/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c/result"
  }
}
```

## Reference to video

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be minimax-h3 |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | Yes |  | Up to 7,000 characters. What to make. |
| `input.resolution` | string | No | 768p | One of: 768p, 2k. Output resolution. |
| `input.aspect_ratio` | string | No | Follows your input | One of: 16:9, 9:16, 1:1. Shape of the output. |
| `input.duration` | number | No | 4 | 4 to 15 seconds. Seconds of output. |
| `input.images` | array of files | One of |  | Up to 9 files. Reference images. A first frame or main reference goes first. |
| `input.video` | file | One of |  | 1 file. A reference or source clip. Its seconds are billed too. |
| `input.extra` | object | No |  | Up to 8 KB as JSON. Model-specific options. To bill a longer reference clip, send video_seconds: its length in whole seconds. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "minimax-h3",
  "input": {
    "prompt": "A slow push-in on the product from the references",
    "resolution": "768p",
    "aspect_ratio": "16:9",
    "duration": 5,
    "images": [
      "https://example.com/reference-1.jpg"
    ]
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
        "model": "minimax-h3",
        "input": {
            "prompt": "A slow push-in on the product from the references",
            "resolution": "768p",
            "aspect_ratio": "16:9",
            "duration": 5,
            "images": [
                "https://example.com/reference-1.jpg",
            ],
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
    model: "minimax-h3",
    input: {
      prompt: "A slow push-in on the product from the references",
      resolution: "768p",
      aspect_ratio: "16:9",
      duration: 5,
      images: [
        "https://example.com/reference-1.jpg",
      ],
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
		"model": "minimax-h3",
		"input": map[string]any{
			"prompt": "A slow push-in on the product from the references",
			"resolution": "768p",
			"aspect_ratio": "16:9",
			"duration": 5,
			"images": []any{
				"https://example.com/reference-1.jpg",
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
              "model": "minimax-h3",
              "input": {
                "prompt": "A slow push-in on the product from the references",
                "resolution": "768p",
                "aspect_ratio": "16:9",
                "duration": 5,
                "images": [
                  "https://example.com/reference-1.jpg"
                ]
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
    'model' => 'minimax-h3',
    'input' => [
        'prompt' => 'A slow push-in on the product from the references',
        'resolution' => '768p',
        'aspect_ratio' => '16:9',
        'duration' => 5,
        'images' => [
            'https://example.com/reference-1.jpg',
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
      "model": "minimax-h3",
      "input": {
        "prompt": "A slow push-in on the product from the references",
        "resolution": "768p",
        "aspect_ratio": "16:9",
        "duration": 5,
        "images": [
          "https://example.com/reference-1.jpg"
        ]
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "minimax-h3",
  "input": {
    "prompt": "A slow push-in on the product from the references",
    "resolution": "768p",
    "aspect_ratio": "16:9",
    "duration": 5,
    "images": [
      "https://example.com/reference-1.jpg"
    ]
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
    "model": "minimax-h3",
    "variant": "768p",
    "units": 5,
    "price_usd": 0.225,
    "outputs": [],
    "created_at": "2026-11-01T18:04:11.000Z",
    "status_url": "/v1/generations/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "result_url": "/v1/jobs/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c/result"
  }
}
```

## Edit video

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be minimax-h3 |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | Yes |  | Up to 7,000 characters. What to make. |
| `input.resolution` | string | No | 768p | One of: 768p, 2k. Output resolution. |
| `input.duration` | number | No | 4 | 4 to 15 seconds. Seconds of output. |
| `input.video` | file | Yes |  | 1 file. A reference or source clip. Its seconds are billed too. |
| `input.extra` | object | No |  | Up to 8 KB as JSON. Model-specific options. To bill a longer reference clip, send video_seconds: its length in whole seconds. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "minimax-h3",
  "input": {
    "prompt": "Make the car red",
    "resolution": "768p",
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
        "model": "minimax-h3",
        "input": {
            "prompt": "Make the car red",
            "resolution": "768p",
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
    model: "minimax-h3",
    input: {
      prompt: "Make the car red",
      resolution: "768p",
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
		"model": "minimax-h3",
		"input": map[string]any{
			"prompt": "Make the car red",
			"resolution": "768p",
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
              "model": "minimax-h3",
              "input": {
                "prompt": "Make the car red",
                "resolution": "768p",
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
    'model' => 'minimax-h3',
    'input' => [
        'prompt' => 'Make the car red',
        'resolution' => '768p',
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
      "model": "minimax-h3",
      "input": {
        "prompt": "Make the car red",
        "resolution": "768p",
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
  "model": "minimax-h3",
  "input": {
    "prompt": "Make the car red",
    "resolution": "768p",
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
    "model": "minimax-h3",
    "variant": "768p+video_input",
    "units": 10,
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
