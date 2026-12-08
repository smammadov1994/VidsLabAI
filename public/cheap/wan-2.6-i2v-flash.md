# Cheapest Wan 2.6 I2V Flash API

Prices checked 2 Nov 2026.

Wan 2.6 I2V Flash on VidsLab is $0.03/s at 720p, $0.04/s at 1080p.
We don't have another platform's price for this model yet.


## What a clip costs

| Length | 720p | 1080p |
| --- | --- | --- |
| 5 seconds | $0.15 | $0.20 |
| 10 seconds | $0.30 | $0.40 |
| 15 seconds | $0.45 | $0.60 |


## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"wan-2.6-i2v-flash","input":{"prompt":"A product on a table","resolution":"720p"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"wan-2.6-i2v-flash","input":{"prompt":"A product on a table","resolution":"720p"}}'
```

### How much does the Wan 2.6 I2V Flash API cost?

Wan 2.6 I2V Flash on VidsLab is $0.03/s at 720p, $0.04/s at 1080p. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Wan 2.6 I2V Flash price compare?

We don't have another platform's price for this model yet.

### How do I call the Wan 2.6 I2V Flash API?

Send POST /v1/estimate with the model id wan-2.6-i2v-flash to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
