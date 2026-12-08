# VidsLab API Pricing

Live public rates in USD, generated directly from the served VidsLab catalogue. Pay per successful output from one prepaid balance; failed runs are free.

- Live JSON catalogue (every model, parameter and price): `GET https://vidslab.ai/v1/models`
- Side-by-side platform price comparisons (JSON): `GET https://vidslab.ai/v1/compare`
- Exact request estimate (free, no key): `POST https://vidslab.ai/v1/estimate`
- Account quote with balance check (free, API key): `POST https://vidslab.ai/v1/generations/quote`
- Agent guide and skill: https://vidslab.ai/AGENTS.md and https://vidslab.ai/SKILL.md

## Video models

| Model | ID | Maker | Setting | Price | Unit |
| - | - | - | - | - | - |
| VidsLab 1.5 | `vidslab-video-flash` | VidsLab | Any setting | $0.04 | per second |
| Seed Audio 1.5 Translate | `seed-audio-1.5-translate` | ByteDance | Any setting | $0.0133 | per second |
| Wan 4 Preview | `wan-4-preview` | Alibaba | 480p | $0.025 | per second |
| Wan 4 Preview | `wan-4-preview` | Alibaba | 720p | $0.05 | per second |
| Wan 4 Preview | `wan-4-preview` | Alibaba | 1080p | $0.10 | per second |
| Wan 4 Preview | `wan-4-preview` | Alibaba | 480p, reference video | $0.025 | per second |
| Wan 4 Preview | `wan-4-preview` | Alibaba | 720p, reference video | $0.05 | per second |
| Wan 4 Preview | `wan-4-preview` | Alibaba | 1080p, reference video | $0.10 | per second |
| Seedance 2.5 | `seedance-2.5` | ByteDance | 480p | $0.09 | per second |
| Seedance 2.5 | `seedance-2.5` | ByteDance | 720p | $0.21 | per second |
| Seedance 2.5 | `seedance-2.5` | ByteDance | 1080p | $0.52 | per second |
| Seedance 2.5 | `seedance-2.5` | ByteDance | 480p, reference video | $0.059 | per second |
| Seedance 2.5 | `seedance-2.5` | ByteDance | 720p, reference video | $0.15 | per second |
| Seedance 2.5 | `seedance-2.5` | ByteDance | 1080p, reference video | $0.34 | per second |
| Seedance 2.5 Boost | `seedance-2.5-boost` | VidsLab | 1080p | $0.27 | per second |
| Seedance 2.5 Boost | `seedance-2.5-boost` | VidsLab | 1080p, reference video | $0.16 | per second |
| Seedance 2.5 Flash | `seedance-2.5-flash` | ByteDance | 480p | $0.085 | per second |
| Seedance 2.5 Flash | `seedance-2.5-flash` | ByteDance | 720p | $0.185 | per second |
| Seedance 2.5 Flash | `seedance-2.5-flash` | ByteDance | 480p, reference video | $0.053 | per second |
| Seedance 2.5 Flash | `seedance-2.5-flash` | ByteDance | 720p, reference video | $0.109 | per second |
| Wan 4 Prime | `wan-4-prime` | Alibaba | 480p | $0.058 | per second |
| Wan 4 Prime | `wan-4-prime` | Alibaba | 720p | $0.116 | per second |
| Wan 4 Prime | `wan-4-prime` | Alibaba | 1080p | $0.231 | per second |
| Wan 4 Prime | `wan-4-prime` | Alibaba | 480p, reference video | $0.046 | per second |
| Wan 4 Prime | `wan-4-prime` | Alibaba | 720p, reference video | $0.093 | per second |
| Wan 4 Prime | `wan-4-prime` | Alibaba | 1080p, reference video | $0.185 | per second |
| MAGI-2 | `magi-2` | Sand AI | 1080p | $0.075 | per second |
| MAGI-2 | `magi-2` | Sand AI | 1080p, reference video | $0.075 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 480p | $0.10 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 720p | $0.23 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 1080p | $0.57 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 2K | $1.40 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 4K | $1.54 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 480p, reference video | $0.07 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 720p, reference video | $0.14 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 1080p, reference video | $0.34 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 2K, reference video | $0.82 | per second |
| Vidra 3.0 | `vidra-3.0` | VidsLab | 4K, reference video | $0.91 | per second |
| VidsLab 2 | `vidslab-video-2` | VidsLab | 720p | $0.221 | per second |
| VidsLab 2 | `vidslab-video-2` | VidsLab | 1080p | $0.377 | per second |
| Kling 4.0 | `kling-4.0` | Kuaishou | 720p | $0.135 | per second |
| Kling 4.0 | `kling-4.0` | Kuaishou | 720p, reference video | $0.08 | per second |
| Kling 4.0 | `kling-4.0` | Kuaishou | 1080p | $0.20 | per second |
| Kling 4.0 | `kling-4.0` | Kuaishou | 1080p, reference video | $0.12 | per second |
| Wan 3.0 | `wan-3.0` | Alibaba | 480p | $0.04 | per second |
| Wan 3.0 | `wan-3.0` | Alibaba | 720p | $0.07 | per second |
| Wan 3.0 | `wan-3.0` | Alibaba | 1080p | $0.14 | per second |
| Wan 3.0 Prime | `wan-3.0-prime` | Alibaba | 480p | $0.07 | per second |
| Wan 3.0 Prime | `wan-3.0-prime` | Alibaba | 720p | $0.13 | per second |
| Wan 3.0 Prime | `wan-3.0-prime` | Alibaba | 1080p | $0.26 | per second |
| Veo 3.1 Fast | `veo-3.1-fast` | Google | 720p | $0.08 | per second |
| Veo 3.1 Fast | `veo-3.1-fast` | Google | 720p, with audio | $0.10 | per second |
| Veo 3.1 Fast | `veo-3.1-fast` | Google | 1080p | $0.10 | per second |
| Veo 3.1 Fast | `veo-3.1-fast` | Google | 1080p, with audio | $0.11 | per second |
| Veo 3.1 Fast | `veo-3.1-fast` | Google | 4K | $0.25 | per second |
| Veo 3.1 Fast | `veo-3.1-fast` | Google | 4K, with audio | $0.29 | per second |
| Veo 3.1 | `veo-3.1` | Google | 720p | $0.72 | per second |
| Veo 3.1 | `veo-3.1` | Google | 720p, with audio | $0.72 | per second |
| Veo 3.1 | `veo-3.1` | Google | 1080p | $0.75 | per second |
| Veo 3.1 | `veo-3.1` | Google | 1080p, with audio | $0.75 | per second |
| Veo 3.1 | `veo-3.1` | Google | 4K | $0.92 | per second |
| Veo 3.1 | `veo-3.1` | Google | 4K, with audio | $0.92 | per second |
| Kling 3.0 | `kling-3.0` | Kuaishou | 720p | $0.09 | per second |
| Kling 3.0 | `kling-3.0` | Kuaishou | 720p, with audio | $0.13 | per second |
| Kling 3.0 | `kling-3.0` | Kuaishou | 1080p | $0.12 | per second |
| Kling 3.0 | `kling-3.0` | Kuaishou | 1080p, with audio | $0.17 | per second |
| Kling 3.0 | `kling-3.0` | Kuaishou | 4K | $0.42 | per second |
| Kling 3.0 | `kling-3.0` | Kuaishou | 4K, with audio | $0.42 | per second |
| Seedance 2.0 | `seedance-2.0` | ByteDance | 480p | $0.08 | per second |
| Seedance 2.0 | `seedance-2.0` | ByteDance | 720p | $0.15 | per second |
| Seedance 2.0 | `seedance-2.0` | ByteDance | 1080p | $0.40 | per second |
| Seedance 2.0 | `seedance-2.0` | ByteDance | 4K | $0.83 | per second |
| Wan 2.6 | `wan-2.6` | Alibaba | 720p | $0.07 | per second |
| Wan 2.6 | `wan-2.6` | Alibaba | 1080p | $0.11 | per second |
| Hailuo 2.3 | `hailuo-2.3` | MiniMax | 768p | $0.06 | per second |
| Hailuo 2.3 | `hailuo-2.3` | MiniMax | 1080p | $0.09 | per second |
| HappyHorse 1.0 | `happyhorse-1.0` | Alibaba | 720p | $0.17 | per second |
| HappyHorse 1.0 | `happyhorse-1.0` | Alibaba | 1080p | $0.29 | per second |
| HappyHorse 1.1 | `happyhorse-1.1` | Alibaba | 720p | $0.15 | per second |
| Wan 2.5 | `wan-2.5` | Alibaba | 480p | $0.05 | per second |
| Wan 2.5 | `wan-2.5` | Alibaba | 720p | $0.08 | per second |
| Wan 2.5 | `wan-2.5` | Alibaba | 1080p | $0.13 | per second |
| Wan 2.6 Flash | `wan-2.6-flash` | Alibaba | 720p | $0.03 | per second |
| Wan 2.6 Flash | `wan-2.6-flash` | Alibaba | 720p, with audio | $0.05 | per second |
| Wan 2.6 Flash | `wan-2.6-flash` | Alibaba | 1080p | $0.04 | per second |
| Wan 2.6 Flash | `wan-2.6-flash` | Alibaba | 1080p, with audio | $0.07 | per second |
| Wan 2.6 I2V | `wan-2.6-i2v` | Alibaba | 720p | $0.09 | per second |
| Wan 2.6 I2V | `wan-2.6-i2v` | Alibaba | 1080p | $0.14 | per second |
| Wan 2.6 I2V Flash | `wan-2.6-i2v-flash` | Alibaba | 720p | $0.03 | per second |
| Wan 2.6 I2V Flash | `wan-2.6-i2v-flash` | Alibaba | 720p, with audio | $0.05 | per second |
| Wan 2.6 I2V Flash | `wan-2.6-i2v-flash` | Alibaba | 1080p | $0.04 | per second |
| Wan 2.6 I2V Flash | `wan-2.6-i2v-flash` | Alibaba | 1080p, with audio | $0.07 | per second |
| Wan 2.7 | `wan-2.7` | Alibaba | 720p | $0.09 | per second |
| Wan 2.7 | `wan-2.7` | Alibaba | 1080p | $0.14 | per second |
| Wan 2.7 R2V | `wan-2.7-r2v` | Alibaba | 720p | $0.09 | per second |
| Wan 2.7 R2V | `wan-2.7-r2v` | Alibaba | 1080p | $0.14 | per second |
| Wan 2.7 Video Edit | `wan-2.7-videoedit` | Alibaba | 720p | $0.09 | per second |
| Wan 2.7 Video Edit | `wan-2.7-videoedit` | Alibaba | 720p, reference video | $0.09 | per second |
| Wan 2.7 Video Edit | `wan-2.7-videoedit` | Alibaba | 1080p | $0.14 | per second |
| Wan 2.7 Video Edit | `wan-2.7-videoedit` | Alibaba | 1080p, reference video | $0.14 | per second |
| Flux 3 Video | `flux-3-video` | Black Forest Labs | draft | $0.06 | per second |
| Flux 3 Video | `flux-3-video` | Black Forest Labs | fhd | $0.29 | per second |
| Flux 3 Video | `flux-3-video` | Black Forest Labs | hd | $0.17 | per second |
| Flux 3 Video | `flux-3-video` | Black Forest Labs | draft, reference video | $0.12 | per second |
| Flux 3 Video | `flux-3-video` | Black Forest Labs | fhd, reference video | $0.53 | per second |
| Flux 3 Video | `flux-3-video` | Black Forest Labs | hd, reference video | $0.41 | per second |
| Seedance 2.0 Face | `seedance-2.0-face` | ByteDance | 480p | $0.13 | per second |
| Seedance 2.0 Face | `seedance-2.0-face` | ByteDance | 720p | $0.27 | per second |
| Seedance 2.0 Face | `seedance-2.0-face` | ByteDance | 1080p | $0.63 | per second |
| Seedance 2.0 Fast | `seedance-2.0-fast` | ByteDance | 480p | $0.05 | per second |
| Seedance 2.0 Fast | `seedance-2.0-fast` | ByteDance | 720p | $0.11 | per second |
| Seedance 2.0 Fast Face | `seedance-2.0-fast-face` | ByteDance | 480p | $0.10 | per second |
| Seedance 2.0 Fast Face | `seedance-2.0-fast-face` | ByteDance | 720p | $0.22 | per second |
| Seedance 2.0 Mini | `seedance-2.0-mini` | ByteDance | 480p | $0.03 | per second |
| Seedance 2.0 Mini | `seedance-2.0-mini` | ByteDance | 720p | $0.05 | per second |
| Gemini Omni 1.1 Flash | `gemini-omni-1.1-flash` | Google | 360p | $0.043 | per second |
| Gemini Omni 1.1 Flash | `gemini-omni-1.1-flash` | Google | 720p | $0.071 | per second |
| Gemini Omni 1.1 Flash | `gemini-omni-1.1-flash` | Google | 1080p | $0.071 | per second |
| Gemini Omni 1.2 Flash | `gemini-omni-1.2-flash` | Google | 360p | $0.019 | per second |
| Gemini Omni 1.2 Flash | `gemini-omni-1.2-flash` | Google | 720p | $0.044 | per second |
| Gemini Omni 1.2 Flash | `gemini-omni-1.2-flash` | Google | 1080p | $0.049 | per second |
| Gemini Omni 1.2 Flash | `gemini-omni-1.2-flash` | Google | 4K | $0.10 | per second |
| Gemini Omni Flash Preview | `gemini-omni-flash-preview` | Google | Any setting | $0.11 | per second |
| Veo 3.1 Lite | `veo-3.1-lite` | Google | 720p | $0.05 | per second |
| Veo 3.1 Lite | `veo-3.1-lite` | Google | 1080p | $0.06 | per second |
| Veo 3.1 Lite | `veo-3.1-lite` | Google | 4K | $0.24 | per second |
| Kling 2.6 Motion Control | `kling-2.6-motion-control` | Kuaishou | 720p | $0.07 | per second |
| Kling 2.6 Motion Control | `kling-2.6-motion-control` | Kuaishou | 1080p | $0.12 | per second |
| Kling 2.6 Standard | `kling-2.6-std` | Kuaishou | Any setting | $0.05 | per second |
| Kling 3.0 Motion Control | `kling-3.0-motion-control` | Kuaishou | 720p | $0.13 | per second |
| Kling 3.0 Motion Control | `kling-3.0-motion-control` | Kuaishou | 1080p | $0.17 | per second |
| Kling 3.0 Omni | `kling-3.0-omni` | Kuaishou | 720p | $0.09 | per second |
| Kling 3.0 Omni | `kling-3.0-omni` | Kuaishou | 720p, with audio | $0.12 | per second |
| Kling 3.0 Omni | `kling-3.0-omni` | Kuaishou | 720p, reference video | $0.13 | per second |
| Kling 3.0 Omni | `kling-3.0-omni` | Kuaishou | 1080p | $0.12 | per second |
| Kling 3.0 Omni | `kling-3.0-omni` | Kuaishou | 1080p, with audio | $0.14 | per second |
| Kling 3.0 Omni | `kling-3.0-omni` | Kuaishou | 1080p, reference video | $0.17 | per second |
| Kling O1 | `kling-o1` | Kuaishou | 720p | $0.09 | per second |
| Kling O1 | `kling-o1` | Kuaishou | 1080p | $0.12 | per second |
| Hailuo 2.3 Fast | `hailuo-2.3-fast` | MiniMax | 768p | $0.04 | per second |
| Hailuo 2.3 Fast | `hailuo-2.3-fast` | MiniMax | 1080p | $0.06 | per second |
| MiniMax H3 | `minimax-h3` | MiniMax | 768p | $0.045 | per second |
| MiniMax H3 | `minimax-h3` | MiniMax | 768p, reference video | $0.05 | per second |
| MiniMax H3 | `minimax-h3` | MiniMax | 2K | $0.08 | per second |
| MiniMax H3 | `minimax-h3` | MiniMax | 2K, reference video | $0.08 | per second |
| MiniMax H3 Max | `minimax-h3-max` | MiniMax | 480p | $0.05 | per second |
| MiniMax H3 Max | `minimax-h3-max` | MiniMax | 768p | $0.08 | per second |
| MiniMax H3 Max | `minimax-h3-max` | MiniMax | 1080p | $0.16 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 360p | $0.02 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 360p, with audio | $0.03 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 540p | $0.03 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 540p, with audio | $0.04 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 720p | $0.04 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 720p, with audio | $0.05 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 1080p | $0.08 | per second |
| PixVerse V6 | `pixverse-v6` | PixVerse | 1080p, with audio | $0.10 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 360p | $0.03 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 360p, with audio | $0.04 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 540p | $0.04 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 540p, with audio | $0.05 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 720p | $0.05 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 720p, with audio | $0.07 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 1080p | $0.10 | per second |
| PixVerse V6 Max | `pixverse-v6-max` | PixVerse | 1080p, with audio | $0.13 | per second |
| Vidu Q3 | `vidu-q3` | Shengshu | 540p | $0.05 | per second |
| Vidu Q3 | `vidu-q3` | Shengshu | 720p | $0.10 | per second |
| Vidu Q3 | `vidu-q3` | Shengshu | 1080p | $0.13 | per second |
| Vidu Q3 Mix | `vidu-q3-mix` | Shengshu | 720p | $0.13 | per second |
| Vidu Q3 Mix | `vidu-q3-mix` | Shengshu | 1080p | $0.15 | per second |
| Vidu Q3 Pro | `vidu-q3-pro` | Shengshu | 540p | $0.07 | per second |
| Vidu Q3 Pro | `vidu-q3-pro` | Shengshu | 720p | $0.15 | per second |
| Vidu Q3 Pro | `vidu-q3-pro` | Shengshu | 1080p | $0.16 | per second |
| Vidu Q3 Turbo | `vidu-q3-turbo` | Shengshu | 540p | $0.04 | per second |
| Vidu Q3 Turbo | `vidu-q3-turbo` | Shengshu | 720p | $0.06 | per second |
| Vidu Q3 Turbo | `vidu-q3-turbo` | Shengshu | 1080p | $0.07 | per second |
| Vidu Q4 Preview | `vidu-q4-preview` | Shengshu | 540p | $0.06 | per second |
| Vidu Q4 Preview | `vidu-q4-preview` | Shengshu | 720p | $0.12 | per second |
| Vidu Q4 Preview | `vidu-q4-preview` | Shengshu | 1080p | $0.13 | per second |
| Vidu Q4 Preview | `vidu-q4-preview` | Shengshu | 2K | $0.21 | per second |
| Vidu Q4 Preview | `vidu-q4-preview` | Shengshu | 4K | $0.42 | per second |
| SkyReels V4 Fast | `skyreels-v4-fast` | Skywork | 480p | $0.08 | per second |
| SkyReels V4 Fast | `skyreels-v4-fast` | Skywork | 720p | $0.11 | per second |
| SkyReels V4 Fast | `skyreels-v4-fast` | Skywork | 1080p | $0.28 | per second |
| SkyReels V4 Standard | `skyreels-v4-std` | Skywork | 480p | $0.11 | per second |
| SkyReels V4 Standard | `skyreels-v4-std` | Skywork | 720p | $0.14 | per second |
| SkyReels V4 Standard | `skyreels-v4-std` | Skywork | 1080p | $0.35 | per second |
| Grok Imagine Video 1.5 | `grok-imagine-video-1.5` | xAI | 480p | $0.04 | per second |
| Grok Imagine Video 1.5 | `grok-imagine-video-1.5` | xAI | 720p | $0.07 | per second |
| Grok Imagine Video 1.5 | `grok-imagine-video-1.5` | xAI | 1080p | $0.13 | per second |
| Seedance 1.5 Pro | `seedance-1.5-pro` | ByteDance | 480p | $0.03 | per second |
| Seedance 1.5 Pro | `seedance-1.5-pro` | ByteDance | 720p | $0.06 | per second |
| Seedance 1.5 Pro | `seedance-1.5-pro` | ByteDance | 1080p | $0.14 | per second |
| Seedance 1.0 Pro Fast | `seedance-1.0-pro-fast` | ByteDance | 480p | $0.015 | per second |
| Seedance 1.0 Pro Fast | `seedance-1.0-pro-fast` | ByteDance | 720p | $0.03 | per second |
| Seedance 1.0 Pro Fast | `seedance-1.0-pro-fast` | ByteDance | 1080p | $0.06 | per second |

## Image models

| Model | ID | Maker | Setting | Price | Unit |
| - | - | - | - | - | - |
| VidsLab-Image 1.5 | `ugc-image-1` | VidsLab | Any setting | $0.09 | per image |
| Seedream 5.5 | `seedream-5.5` | ByteDance | 1K | $0.0192 | per image |
| Seedream 5.5 | `seedream-5.5` | ByteDance | 1.5K | $0.0192 | per image |
| Seedream 5.5 | `seedream-5.5` | ByteDance | 2K | $0.0336 | per image |
| Nano Banana Pro | `nano-banana-pro` | Google | 1K | $0.04 | per image |
| Nano Banana Pro | `nano-banana-pro` | Google | 2K | $0.04 | per image |
| Nano Banana Pro | `nano-banana-pro` | Google | 4K | $0.08 | per image |
| Nano Banana 2 | `nano-banana-2` | Google | 0.5K | $0.07 | per image |
| Nano Banana 2 | `nano-banana-2` | Google | 1K | $0.03 | per image |
| Nano Banana 2 | `nano-banana-2` | Google | 2K | $0.03 | per image |
| Nano Banana 2 | `nano-banana-2` | Google | 4K | $0.04 | per image |
| GPT Image 2 | `gpt-image-2` | OpenAI | 1K | $0.03 | per image |
| GPT Image 2 | `gpt-image-2` | OpenAI | 2K | $0.03 | per image |
| GPT Image 2 | `gpt-image-2` | OpenAI | 4K | $0.03 | per image |
| Nano Banana | `nano-banana` | Google | Any setting | $0.03 | per image |
| Seedream 4.5 | `seedream-4.5` | ByteDance | Any setting | $0.04 | per image |
| Seedream 5.0 Pro | `seedream-5.0-pro` | ByteDance | 1K | $0.04 | per image |
| Seedream 5.0 Pro | `seedream-5.0-pro` | ByteDance | 1.5K | $0.04 | per image |
| Seedream 5.0 Pro | `seedream-5.0-pro` | ByteDance | 2K | $0.04 | per image |
| Flux 2 Pro | `flux-2-pro` | Black Forest Labs | 1mp | $0.03 | per image |
| Flux 2 Pro | `flux-2-pro` | Black Forest Labs | 2mp | $0.05 | per image |
| Flux 2 Pro | `flux-2-pro` | Black Forest Labs | 3mp | $0.06 | per image |
| Flux 2 Pro | `flux-2-pro` | Black Forest Labs | 4mp | $0.08 | per image |
| Midjourney V7 | `midjourney-v7` | Midjourney | fast | $0.07 | per image |
| Midjourney V7 | `midjourney-v7` | Midjourney | relax | $0.06 | per image |
| Midjourney V7 | `midjourney-v7` | Midjourney | turbo | $0.13 | per image |
| Qwen Image 2.0 | `qwen-image-2.0` | Alibaba | Any setting | $0.03 | per image |
| Qwen Image 2.0 Pro | `qwen-image-2.0-pro` | Alibaba | Any setting | $0.07 | per image |
| Qwen Image 3.0 | `qwen-image-3.0` | Alibaba | 1K | $0.03 | per image |
| Qwen Image 3.0 | `qwen-image-3.0` | Alibaba | 2K | $0.03 | per image |
| Qwen Image 3.0 Pro | `qwen-image-3.0-pro` | Alibaba | 1K | $0.04 | per image |
| Qwen Image 3.0 Pro | `qwen-image-3.0-pro` | Alibaba | 2K | $0.08 | per image |
| Wan 2.7 Image | `wan-2.7-image` | Alibaba | Any setting | $0.03 | per image |
| Wan 2.7 Image Pro | `wan-2.7-image-pro` | Alibaba | Any setting | $0.07 | per image |
| Z Image Turbo | `z-image-turbo` | Alibaba | Any setting | $0.02 | per image |
| Flux 2 Flex | `flux-2-flex` | Black Forest Labs | 1mp | $0.05 | per image |
| Flux 2 Flex | `flux-2-flex` | Black Forest Labs | 2mp | $0.10 | per image |
| Flux 2 Flex | `flux-2-flex` | Black Forest Labs | 3mp | $0.15 | per image |
| Flux 2 Flex | `flux-2-flex` | Black Forest Labs | 4mp | $0.20 | per image |
| Flux 2 Max | `flux-2-max` | Black Forest Labs | 1mp | $0.07 | per image |
| Flux 2 Max | `flux-2-max` | Black Forest Labs | 2mp | $0.10 | per image |
| Flux 2 Max | `flux-2-max` | Black Forest Labs | 3mp | $0.13 | per image |
| Flux 2 Max | `flux-2-max` | Black Forest Labs | 4mp | $0.16 | per image |
| Flux 3 | `flux-3` | Black Forest Labs | 768sq | $0.05 | per image |
| Flux 3 | `flux-3` | Black Forest Labs | 1K | $0.05 | per image |
| Flux 3 | `flux-3` | Black Forest Labs | 1.5K | $0.07 | per image |
| Flux 3 | `flux-3` | Black Forest Labs | 2K | $0.10 | per image |
| Flux 3 | `flux-3` | Black Forest Labs | 4K | $0.61 | per image |
| Flux 3 Klein | `flux-3-klein` | Black Forest Labs | 768sq | $0.01 | per image |
| Flux 3 Klein | `flux-3-klein` | Black Forest Labs | 1K | $0.01 | per image |
| Flux 3 Klein | `flux-3-klein` | Black Forest Labs | 1.5K | $0.02 | per image |
| Flux 3 Klein | `flux-3-klein` | Black Forest Labs | 2K | $0.02 | per image |
| Flux 3 Klein | `flux-3-klein` | Black Forest Labs | 4K | $0.04 | per image |
| Flux Kontext Pro | `flux-kontext-pro` | Black Forest Labs | Any setting | $0.04 | per image |
| Seedream 4.0 | `seedream-4.0` | ByteDance | Any setting | $0.029 | per image |
| Seedream 5.0 Flash | `seedream-5.0-flash` | ByteDance | Any setting | $0.02 | per image |
| Seedream 5.0 Lite | `seedream-5.0-lite` | ByteDance | 4K | $0.04 | per image |
| Nano Banana 2 Lite | `nano-banana-2-lite` | Google | 1K | $0.02 | per image |
| Nano Banana 2.1 | `nano-banana-2.1` | Google | 1K | $0.03 | per image |
| Nano Banana 2.1 | `nano-banana-2.1` | Google | 2K | $0.03 | per image |
| Nano Banana 2.1 | `nano-banana-2.1` | Google | 4K | $0.04 | per image |
| MAI Image 2.6 | `mai-image-2.6` | Microsoft | 1K | $0.04 | per image |
| MAI Image 2.6 | `mai-image-2.6` | Microsoft | 2K | $0.09 | per image |
| MAI Image 2.6 Flash | `mai-image-2.6-flash` | Microsoft | 1K | $0.02 | per image |
| MAI Image 2.6 Flash | `mai-image-2.6-flash` | Microsoft | 2K | $0.05 | per image |
| GPT Image 1 | `gpt-image-1` | OpenAI | low | $0.02 | per image |
| GPT Image 1 | `gpt-image-1` | OpenAI | medium | $0.06 | per image |
| GPT Image 1 | `gpt-image-1` | OpenAI | high | $0.20 | per image |
| GPT Image 2.5 Flare | `gpt-image-2.5-flare` | OpenAI | 1K | $0.02 | per image |
| GPT Image 2.5 Flare | `gpt-image-2.5-flare` | OpenAI | 2K | $0.02 | per image |
| GPT Image 2.5 Flare | `gpt-image-2.5-flare` | OpenAI | 4K | $0.03 | per image |
| GPT Image 2.5 Sunburst | `gpt-image-2.5-sunburst` | OpenAI | 1K | $0.02 | per image |
| GPT Image 2.5 Sunburst | `gpt-image-2.5-sunburst` | OpenAI | 2K | $0.02 | per image |
| GPT Image 2.5 Sunburst | `gpt-image-2.5-sunburst` | OpenAI | 4K | $0.03 | per image |
| Hunyuan Image 3.5 Preview | `hunyuan-image-3.5-preview` | Tencent | 1K | $0.03 | per image |
| Hunyuan Image 3.5 Preview | `hunyuan-image-3.5-preview` | Tencent | 2K | $0.03 | per image |
| Hunyuan Image 3.5 Preview | `hunyuan-image-3.5-preview` | Tencent | 4K | $0.04 | per image |
| Grok Imagine Image | `grok-imagine-image` | xAI | 1K | $0.02 | per image |
| Grok Imagine Image | `grok-imagine-image` | xAI | 2K | $0.02 | per image |
| Grok Imagine Image 2.0 | `grok-imagine-image-2.0` | xAI | 1K | $0.02 | per image |
| Grok Imagine Image 2.0 | `grok-imagine-image-2.0` | xAI | 1.5K | $0.02 | per image |
| Grok Imagine Image 2.0 | `grok-imagine-image-2.0` | xAI | 2K | $0.02 | per image |
| Grok Imagine Image 2.0 Quality | `grok-imagine-image-2.0-quality` | xAI | 1K | $0.05 | per image |
| Grok Imagine Image 2.0 Quality | `grok-imagine-image-2.0-quality` | xAI | 2K | $0.07 | per image |
| Grok Imagine 1.5 Edit | `grok-imagine-1.5-edit` | xAI | Any setting | $0.02 | per image |

## Audio models

| Model | ID | Maker | Setting | Price | Unit |
| - | - | - | - | - | - |
| Seed Audio 1.5 | `seed-audio-1.5` | ByteDance | Any setting | $0.005 | per second |
| Seed Audio 1.5 Video to Audio | `seed-audio-1.5-video-to-audio` | ByteDance | Any setting | $0.03 | per second |
| Seed Audio 1.5 Audio Separation | `seed-audio-1.5-audio-separation` | ByteDance | Any setting | $0.0018 | per second |
| MiniMax Speech 2.8 | `minimax-speech-2.8` | MiniMax | hd | $0.15 | per 1,000 characters |
| MiniMax Speech 2.8 | `minimax-speech-2.8` | MiniMax | turbo | $0.09 | per 1,000 characters |
| Suno V6 | `suno-v6` | Suno | Any setting | $0.08 | per job |

## Upscale models

| Model | ID | Maker | Setting | Price | Unit |
| - | - | - | - | - | - |
| Flux 3 Upscale | `flux-3-upscale` | Black Forest Labs | 1080p | $0.08 | per second |
| Flux 3 Upscale | `flux-3-upscale` | Black Forest Labs | 2K | $0.14 | per second |
| Flux 3 Upscale | `flux-3-upscale` | Black Forest Labs | 4K | $0.32 | per second |
| Flux 3 Upscale | `flux-3-upscale` | Black Forest Labs | 1080p, creative | $0.12 | per second |
| Flux 3 Upscale | `flux-3-upscale` | Black Forest Labs | 2K, creative | $0.20 | per second |
| Flux 3 Upscale | `flux-3-upscale` | Black Forest Labs | 4K, creative | $0.45 | per second |

## Billing notes

- **Prepaid balance only.** No subscription, no seat fees and no monthly minimum. You pay for successful generations only; failed or blocked generations release their hold in full.
- **Reference-video pricing.** Models that accept reference video clips list dedicated `+video_input` rates applied to output plus reference video seconds (on models with `reference_billing.min_output_ratio` on `GET /v1/models/{id}`, output plus reference together bill at least that multiple of output, e.g. `max(output + ref, ceil(5/3 × output))`). Pass `extra.video_seconds` when calling `POST /v1/estimate` for an exact quote; otherwise the estimate assumes each reference clip is as long as the output. Omit `video` (text or images only) to pay for output seconds only.
- **Exact quotes.** Call `POST /v1/estimate` (no key, or with your API key for account-specific wholesale or enterprise rates) or `POST /v1/generations/quote` (with key) before running to verify the exact charge for any parameter combination.
