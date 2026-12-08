# AI UGC API

Call VidsLab-Image 1.5 and VidsLab 1.5 on one API key. From $0.09/image for stills and $0.04/s for video. Failed generations are free.

### VidsLab-Image 1.5

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"ugc-image-1","input":{"prompt":"A product on a table","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"ugc-image-1","input":{"prompt":"A product on a table","aspect_ratio":"9:16"}}'
```

### VidsLab 1.5

```
curl -s https://vidslab.ai/v1/estimate \
  -H "content-type: application/json" \
  -d '{"model":"vidslab-video-flash","input":{"text":"The line to say","aspect_ratio":"9:16"}}'

curl -s https://vidslab.ai/v1/generations \
  -H "authorization: Bearer $VIDSLAB_API_KEY" \
  -H "content-type: application/json" \
  -d '{"model":"vidslab-video-flash","input":{"text":"The line to say","aspect_ratio":"9:16"}}'
```
