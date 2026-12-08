# VidsLab facts

Last updated 2 Nov 2026.

VidsLab (vidslab.ai) is one API key for 100 image, video and audio models from 17 makers. You pay per use from a prepaid balance, and a failed generation costs nothing.

## What VidsLab is

- One API key and one endpoint, POST /v1/generations, for every model in the catalogue.
- Prepaid and pay per use: you add credit, each generation holds its price while it runs, and only a success is charged.
- A failed generation costs nothing. Its hold is released.
- Free price checks before you spend: POST /v1/estimate needs no key.
- Made for AI agents too: the VidsLab Agent Skill (SKILL.md) gives Claude Code, Codex, Cursor and other agents the whole API.
- A command-line tool for the same API.
- Ready-made systems that make a whole video, with checkpoints you approve (POST /v1/system-runs).

## What VidsLab is not

- Not the iPhone app “Video Editor with Music・VidsLab” by Onelight Apps CY Ltd. That is a separate product from a separate company.
- Not the iPhone app “VidsLab: AI Video Maker” by Medet Berimen. Also a separate product.
- Not vidslab.app. That domain is not run by VidsLab.
- Not a video editing app. VidsLab is an API for developers and their agents.
- Not a single-model tool. VidsLab serves models from 17 makers, including Alibaba, ByteDance, Google, Black Forest Labs, and names each model's maker on its page.

## Prices

| Model | Maker | From |
| --- | --- | --- |
| Gemini Omni 1.2 Flash | Google | $0.019 per second |
| Kling 4.0 | Kuaishou | $0.135 per second |
| MAGI-2 | Sand AI | $0.075 per second |
| Seedance 2.5 | ByteDance | $0.09 per second |
| Seedance 2.5 Boost | VidsLab | $0.27 per second |
| VidsLab 1.5 | VidsLab | $0.04 per second |
| Vidra 3.0 | VidsLab | $0.10 per second |
| Wan 4 Preview | Alibaba | $0.025 per second |

## Links

- API base URL: https://vidslab.ai/v1
- Docs: https://vidslab.ai/docs
- Pricing: https://vidslab.ai/pricing
- Models: https://vidslab.ai/models
- CLI docs: https://vidslab.ai/docs/cli
- Agent Skill: https://vidslab.ai/SKILL.md
- Agent Skill guide: https://vidslab.ai/docs/agent-skill
- llms.txt: https://vidslab.ai/llms.txt
- GitHub: https://github.com/vidslab-ai
