# Uploads

A file on your machine goes into a generation as a link. `POST /v1/uploads` takes the file itself as the request body (no multipart), stores it with us and answers with a link to put in `images`, `end_image`, `video`, `videos`, `audio` or `audios`. It is free.

```bash cURL
curl -s -X POST https://vidslab.ai/v1/uploads \
  -H "Authorization: Bearer $VIDSLAB_API_KEY" \
  -H "Content-Type: image/png" \
  -H "X-File-Name: presenter.png" \
  --data-binary @presenter.png
```

```python Python
import os, requests

with open("presenter.png", "rb") as f:
    r = requests.post(
        "https://vidslab.ai/v1/uploads",
        headers={
            "Authorization": f"Bearer {os.environ['VIDSLAB_API_KEY']}",
            "Content-Type": "image/png",
            "X-File-Name": "presenter.png",
        },
        data=f,
    )
url = r.json()["data"]["url"]
```

```js JavaScript
import { readFile } from "node:fs/promises";

const res = await fetch("https://vidslab.ai/v1/uploads", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.VIDSLAB_API_KEY}`,
    "Content-Type": "image/png",
    "X-File-Name": "presenter.png",
  },
  body: await readFile("presenter.png"),
});
const { url } = (await res.json()).data;
```

```json
{
  "data": {
    "url": "https://...",
    "mime": "image/png",
    "bytes": 48213,
    "kind": "image",
    "expires_at": "2026-11-09T12:00:00.000Z"
  }
}
```

| Part | What it is |
| - | - |
| Body | The file's bytes. |
| `Content-Type` | The file's real type. It is checked against the file's first bytes. |
| `X-File-Name` | Optional. Your own record of the name; it never becomes part of the link. |
| `url` | The link to send in an input field. Use it in as many generations as you like until `expires_at` (about a week). |
| `kind` | `image`, `video` or `audio`. |
| `seconds` | Videos and sounds only, when the file can be measured: how long it runs. Use it to check a model's length rules before you send (`seedance-2.5`: up to 30 s of reference video in total and 30 s of sound in total, each clip at least 2 s). |

## Types and sizes

| Kind | Types | Largest upload |
| - | - | - |
| Image | JPEG, PNG, WEBP, GIF | 20 MB |
| Video | MP4, MOV, WEBM | 200 MB |
| Audio | MP3, WAV, M4A, OGG, WEBM | 50 MB |

- Files are deleted 7 days after the upload.
- A file that is not what its `Content-Type` says, or any other type (SVG and HTML included), is refused with `415 unsupported_media_type`. A file over its limit answers `413 file_too_large`.

## Upload once, use it again

An upload's `url` is not tied to one generation. Keep it and put it in every generation that needs the same file (a character sheet, a style reference, a product photo) until its `expires_at`. Sending the same file again is never needed, and if you do, you get the same stored file back with its week started again. `GET /v1/uploads` (`?kind=image|video|audio`) lists the account's uploads still kept, newest first, each with a fresh link.

## Limits

| Limit | Default per account (every key and the dashboard together) | Refused with |
| - | - | - |
| Uploads | 600 a minute | `429 rate_limited` |
| At once | 64 uploads running per API process | `429 too_many_uploads` |
| Daily bytes | Unlimited | `429 daily_upload_limit` only if a deployment cap is configured and reached |

An upload-limit `429` carries a `Retry-After` header (seconds), the same number as `retry_after_seconds` in the body, and the active limits as `limits`. Wait that long before sending the file again. The per-minute limit clears within the minute. The server reads up to 50 MB of a refused upload's body before returning the `429`.

```json
{
  "error": { "message": "This account sent 600 uploads in the last minute, the most allowed. Send it again in 23 seconds. ...", "type": "rate_limit_error", "code": "rate_limited" },
  "limits": { "uploads_per_minute": 600, "uploads_at_once": 64, "daily_mb": null },
  "retry_after_seconds": 23
}
```

## Other ways to send a file

- **A public https link** to a file you host anywhere that serves it without sign-in (a link that lives at least a few minutes). Largest: image 20 MB, video 500 MB, audio 50 MB. Media must download directly.
- **A base64 data URL**, `data:<type>;base64,<bytes>`, for a small file. The whole request body can be at most 1 MB, and base64 makes a file a third bigger, so send anything larger as a link.
- At most 24 files in one generation.

While the generation is `queued`, VidsLab reads each file once, checks its type and size and measures every video and sound. The route gets VidsLab's own short-lived copy, never your link, and the copy is deleted when the generation finishes. A file that cannot be used fails the generation before it reaches a route, so nothing is charged:

| Failure code | Why | Fix |
| - | - | - |
| `invalid_input` | The link could not be downloaded or took too long (5 minutes), the file is over its kind's limit, it is empty, or it is not the kind of file the field takes. The message says which. | Send a public https link or upload the file, a smaller one if it was too large, and the right file type. |
