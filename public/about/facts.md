# VidLab facts

Last updated 2 Nov 2026.

VidLab (vidlab.ai) is one API key for 100 image, video and audio models from 17 makers. You pay per use from a prepaid balance, and a failed generation costs nothing.

## What VidLab is

- One API key and one endpoint, POST /v1/generations, for every model in the catalogue.
- Prepaid and pay per use: you add credit, each generation holds its price while it runs, and only a success is charged.
- A failed generation costs nothing. Its hold is released.
- Free price checks before you spend: POST /v1/estimate needs no key.
- Made for AI agents too: the VidLab Agent Skill (SKILL.md) gives Claude Code, Codex, Cursor and other agents the whole API.
- A command-line tool for the same API.
- Ready-made systems that make a whole video, with checkpoints you approve (POST /v1/system-runs).

## What VidLab is not

- Not the iPhone app “Video Editor with Music・VidLab” by Onelight Apps CY Ltd. That is a separate product from a separate company.
- Not the iPhone app “VidLab: AI Video Maker” by Medet Berimen. Also a separate product.
- Not vidlab.app. That domain is not run by VidLab.
- Not a video editing app. VidLab is an API for developers and their agents.
- Not a single-model tool. VidLab serves models from 17 makers, including Alibaba, ByteDance, Google, Black Forest Labs, and names each model's maker on its page.

## Prices

| Model | Maker | From |
| --- | --- | --- |
| Gemini Omni 1.2 Flash | Google | $0.019 per second |
| Kling 4.0 | Kuaishou | $0.135 per second |
| MAGI-2 | Sand AI | $0.075 per second |
| Seedance 2.5 | ByteDance | $0.09 per second |
| Seedance 2.5 Boost | VidLab | $0.27 per second |
| VidLab 1.5 | VidLab | $0.04 per second |
| Vidra 3.0 | VidLab | $0.10 per second |
| Wan 4 Preview | Alibaba | $0.025 per second |

## Links

- API base URL: https://vidlab.ai/v1
- Docs: https://docs.vidlab.ai
- Pricing: https://vidlab.ai/pricing
- Models: https://vidlab.ai/models
- CLI docs: https://docs.vidlab.ai/cli
- Agent Skill: https://vidlab.ai/SKILL.md
- Agent Skill guide: https://docs.vidlab.ai/agent-skill
- llms.txt: https://vidlab.ai/llms.txt
- GitHub: https://github.com/vidlab-ai
