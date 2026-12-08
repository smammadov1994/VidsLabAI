# Cheapest Veo 3.1 API

Prices checked 2 Nov 2026.

Veo 3.1 on VidsLab is $0.72/s at 720p, $0.75/s at 1080p, $0.92/s at 4K.
We don't have another platform's price for this model yet.




## Call it

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"veo-3.1","input":{"prompt":"A product on a table","resolution":"720p","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"veo-3.1","input":{"prompt":"A product on a table","resolution":"720p","aspect_ratio":"9:16"}}'
```

### How much does the Veo 3.1 API cost?

Veo 3.1 on VidsLab is $0.72/s at 720p, $0.75/s at 1080p, $0.92/s at 4K. A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.

### How does VidsLab's Veo 3.1 price compare?

We don't have another platform's price for this model yet.

### How do I call the Veo 3.1 API?

Send POST /v1/estimate with the model id veo-3.1 to price a request before you spend anything. Send POST /v1/generations with the same body, and your key, to run it. GET /v1/generations/{id} returns the result.

### Are failed generations billed?

A failed generation costs nothing. VidsLab holds the price while a call runs and releases the hold if the call fails. You are charged once, on success.
