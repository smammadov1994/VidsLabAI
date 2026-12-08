# VidsLab 1.5 API

Fast video generation from a prompt or start frame. Choose Talking Video for a spoken script and optional voice reference from any playable audio or video. One 10-second video in 16:9 or 9:16.

| | |
| - | - |
| Model id | `vidslab-video-flash` |
| Maker | VidsLab |
| Kind | Video |
| Endpoint | `POST https://vidslab.ai/v1/generations` |
| Billed | per second of output, only when it succeeds |

## Pricing

| Option | Price |
| - | - |
| `*` | $0.04 |

## Text to video

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be vidslab-video-flash |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | No |  | Up to 2,000 characters. What to make. |
| `input.accent` | string | No |  | Up to 80 characters. Optional spoken accent hint. |
| `input.aspect_ratio` | string | No | 9:16 | One of: 9:16, 16:9. Shape of the output. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "vidslab-video-flash",
  "input": {
    "prompt": "A slow push-in on a perfume bottle on wet black stone",
    "aspect_ratio": "9:16"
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
        "model": "vidslab-video-flash",
        "input": {
            "prompt": "A slow push-in on a perfume bottle on wet black stone",
            "aspect_ratio": "9:16",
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
    model: "vidslab-video-flash",
    input: {
      prompt: "A slow push-in on a perfume bottle on wet black stone",
      aspect_ratio: "9:16",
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
		"model": "vidslab-video-flash",
		"input": map[string]any{
			"prompt": "A slow push-in on a perfume bottle on wet black stone",
			"aspect_ratio": "9:16",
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
              "model": "vidslab-video-flash",
              "input": {
                "prompt": "A slow push-in on a perfume bottle on wet black stone",
                "aspect_ratio": "9:16"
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
    'model' => 'vidslab-video-flash',
    'input' => [
        'prompt' => 'A slow push-in on a perfume bottle on wet black stone',
        'aspect_ratio' => '9:16',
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
      "model": "vidslab-video-flash",
      "input": {
        "prompt": "A slow push-in on a perfume bottle on wet black stone",
        "aspect_ratio": "9:16"
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "vidslab-video-flash",
  "input": {
    "prompt": "A slow push-in on a perfume bottle on wet black stone",
    "aspect_ratio": "9:16"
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
    "model": "vidslab-video-flash",
    "variant": "*",
    "units": 10,
    "price_usd": 0.4,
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
| `model` | string | Yes |  | Must be vidslab-video-flash |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | No |  | Up to 2,000 characters. What to make. |
| `input.accent` | string | No |  | Up to 80 characters. Optional spoken accent hint. |
| `input.aspect_ratio` | string | No | 9:16 | One of: 9:16, 16:9. Shape of the output. |
| `input.images` | array of files | Yes |  | Up to 15 files. Reference images. A first frame or main reference goes first. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "vidslab-video-flash",
  "input": {
    "prompt": "She smiles and lifts the cup",
    "aspect_ratio": "9:16",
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
        "model": "vidslab-video-flash",
        "input": {
            "prompt": "She smiles and lifts the cup",
            "aspect_ratio": "9:16",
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
    model: "vidslab-video-flash",
    input: {
      prompt: "She smiles and lifts the cup",
      aspect_ratio: "9:16",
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
		"model": "vidslab-video-flash",
		"input": map[string]any{
			"prompt": "She smiles and lifts the cup",
			"aspect_ratio": "9:16",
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
              "model": "vidslab-video-flash",
              "input": {
                "prompt": "She smiles and lifts the cup",
                "aspect_ratio": "9:16",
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
    'model' => 'vidslab-video-flash',
    'input' => [
        'prompt' => 'She smiles and lifts the cup',
        'aspect_ratio' => '9:16',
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
      "model": "vidslab-video-flash",
      "input": {
        "prompt": "She smiles and lifts the cup",
        "aspect_ratio": "9:16",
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
  "model": "vidslab-video-flash",
  "input": {
    "prompt": "She smiles and lifts the cup",
    "aspect_ratio": "9:16",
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
    "model": "vidslab-video-flash",
    "variant": "*",
    "units": 10,
    "price_usd": 0.4,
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
| `model` | string | Yes |  | Must be vidslab-video-flash |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.prompt` | string | No |  | Up to 2,000 characters. What to make. |
| `input.accent` | string | No |  | Up to 80 characters. Optional spoken accent hint. |
| `input.aspect_ratio` | string | No | Follows your input | One of: 9:16, 16:9. Shape of the output. |
| `input.images` | array of files | One of |  | Up to 15 files. Reference images. A first frame or main reference goes first. |
| `input.video` | file | One of |  | 1 file. A reference or source clip. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "vidslab-video-flash",
  "input": {
    "prompt": "A slow push-in on the product from the references",
    "aspect_ratio": "9:16",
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
        "model": "vidslab-video-flash",
        "input": {
            "prompt": "A slow push-in on the product from the references",
            "aspect_ratio": "9:16",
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
    model: "vidslab-video-flash",
    input: {
      prompt: "A slow push-in on the product from the references",
      aspect_ratio: "9:16",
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
		"model": "vidslab-video-flash",
		"input": map[string]any{
			"prompt": "A slow push-in on the product from the references",
			"aspect_ratio": "9:16",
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
              "model": "vidslab-video-flash",
              "input": {
                "prompt": "A slow push-in on the product from the references",
                "aspect_ratio": "9:16",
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
    'model' => 'vidslab-video-flash',
    'input' => [
        'prompt' => 'A slow push-in on the product from the references',
        'aspect_ratio' => '9:16',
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
      "model": "vidslab-video-flash",
      "input": {
        "prompt": "A slow push-in on the product from the references",
        "aspect_ratio": "9:16",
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
  "model": "vidslab-video-flash",
  "input": {
    "prompt": "A slow push-in on the product from the references",
    "aspect_ratio": "9:16",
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
    "model": "vidslab-video-flash",
    "variant": "*",
    "units": 10,
    "price_usd": 0.4,
    "outputs": [],
    "created_at": "2026-11-01T18:04:11.000Z",
    "status_url": "/v1/generations/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c",
    "result_url": "/v1/jobs/gen_4Fq9xT2mLr7Kd1sV8bN3pZ0c/result"
  }
}
```

## Talking Video

| Field | Type | Required | Default | Allowed |
| - | - | - | - | - |
| `model` | string | Yes |  | Must be vidslab-video-flash |
| `input` | object | Yes |  | The fields below. |
| `max_cost_usd` | number | No |  | Dollars. The most you will pay. Over it, the call answers 422 and nothing is held. |
| `max_wait_s` | number | No |  | Seconds. The longest you will wait. |
| `input.text` | string | Yes |  | Up to 10 seconds of speech (about 25 words). The script: exactly what the person says. Every video is 10 seconds long. A longer script is refused before anything is held. |
| `input.accent` | string | No |  | Up to 80 characters. Optional spoken accent hint. |
| `input.aspect_ratio` | string | No | Follows your input | One of: 9:16, 16:9. Shape of the output. |
| `input.images` | array of files | No |  | 1 file. The start frame: the person, as the video should open. Optional: if you leave it out, the video is made from your script alone, with a presenter who fits what they say. |
| `input.audio` | file | No |  | 1 file. The voice reference: the voice the person speaks in (any playable audio or video file up to 200 MB, converted on our backend). Optional: if you leave it out, the model speaks in its own voice. Any length, any voice. |

```bash cURL
curl -X POST https://vidslab.ai/v1/generations \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
  "model": "vidslab-video-flash",
  "input": {
    "text": "Fresh coffee, delivered before you wake up.",
    "aspect_ratio": "9:16"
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
        "model": "vidslab-video-flash",
        "input": {
            "text": "Fresh coffee, delivered before you wake up.",
            "aspect_ratio": "9:16",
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
    model: "vidslab-video-flash",
    input: {
      text: "Fresh coffee, delivered before you wake up.",
      aspect_ratio: "9:16",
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
		"model": "vidslab-video-flash",
		"input": map[string]any{
			"text": "Fresh coffee, delivered before you wake up.",
			"aspect_ratio": "9:16",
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
              "model": "vidslab-video-flash",
              "input": {
                "text": "Fresh coffee, delivered before you wake up.",
                "aspect_ratio": "9:16"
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
    'model' => 'vidslab-video-flash',
    'input' => [
        'text' => 'Fresh coffee, delivered before you wake up.',
        'aspect_ratio' => '9:16',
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
      "model": "vidslab-video-flash",
      "input": {
        "text": "Fresh coffee, delivered before you wake up.",
        "aspect_ratio": "9:16"
      }
    }
    """;

var response = await client.PostAsync("https://vidslab.ai/v1/generations",
    new StringContent(body, Encoding.UTF8, "application/json"));
Console.WriteLine($"{(int)response.StatusCode} {await response.Content.ReadAsStringAsync()}");
```

```json JSON
{
  "model": "vidslab-video-flash",
  "input": {
    "text": "Fresh coffee, delivered before you wake up.",
    "aspect_ratio": "9:16"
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
    "model": "vidslab-video-flash",
    "variant": "*",
    "units": 10,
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
