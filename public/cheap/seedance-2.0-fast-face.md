# Cheapest Seedance 2.0 Fast Face API

Prices checked 2 Nov 2026.

Seedance 2.0 Fast Face on VidsLab is $0.10/s at 480p, $0.22/s at 720p.
We don't have another platform's price for this model yet.


## What a clip costs

| Length | 480p | 720p |
| --- | --- | --- |
| 5 seconds | $0.50 | $1.10 |
| 10 seconds | $1.00 | $2.20 |
| 15 seconds | $1.50 | $3.30 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0-fast-face","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"seedance-2.0-fast-face","input":{"prompt":"A product on a table","resolution":"480p","duration":4,"aspect_ratio":"9:16"}}'
```

### How much does the Seedance 2.0 Fast Face API cost?

Seedance 2.0 Fast Face on VidsLab is $0.10/s at 480p, $0.22/s at 720p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Seedance 2.0 Fast Face price compare?

We don't have another platform's price for this model yet.

### How do I call the Seedance 2.0 Fast Face API?

Send POST /v1/estimate with the model id seedance-2.0-fast-face to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
