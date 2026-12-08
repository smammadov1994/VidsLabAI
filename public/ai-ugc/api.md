# AI UGC API

Call VidLab-Image 1.5 and VidLab 1.5 on one API key. From $0.09/image for stills and $0.04/s for video. Failed generations are free.

### VidLab-Image 1.5

```
curl -s https://vidlab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"ugc-image-1","input":{"prompt":"A product on a table","aspect_ratio":"9:16"}}'

curl -s https://vidlab.ai/v1/generations \
  -H "authorization: Bearer $VIDLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"ugc-image-1","input":{"prompt":"A product on a table","aspect_ratio":"9:16"}}'
```

### VidLab 1.5

```
curl -s https://vidlab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"vidlab-video-flash","input":{"text":"The line to say","aspect_ratio":"9:16"}}'

curl -s https://vidlab.ai/v1/generations \
  -H "authorization: Bearer $VIDLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"vidlab-video-flash","input":{"text":"The line to say","aspect_ratio":"9:16"}}'
```
