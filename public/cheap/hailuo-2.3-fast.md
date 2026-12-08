# Cheapest Hailuo 2.3 Fast API

Prices checked 2 Nov 2026.

Hailuo 2.3 Fast on VidsLab is $0.04/s at 768p, $0.06/s at 1080p.
We don't have another platform's price for this model yet.


## What a clip costs

| Length | 768p | 1080p |
| --- | --- | --- |
| 10 seconds | $0.40 | $0.60 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"hailuo-2.3-fast","input":{"prompt":"A product on a table","resolution":"768p"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"hailuo-2.3-fast","input":{"prompt":"A product on a table","resolution":"768p"}}'
```

### How much does the Hailuo 2.3 Fast API cost?

Hailuo 2.3 Fast on VidsLab is $0.04/s at 768p, $0.06/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Hailuo 2.3 Fast price compare?

We don't have another platform's price for this model yet.

### How do I call the Hailuo 2.3 Fast API?

Send POST /v1/estimate with the model id hailuo-2.3-fast to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
