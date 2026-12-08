# Errors

A **request error** is an HTTP status of 400 or above: nothing was started and nothing is held. A generation that is accepted and then stops is not a request error: it ends `failed`, free, see [Why a generation failed](https://vidslab.ai/docs/why-a-generation-failed).

Every request error has the same shape. Every answer carries an `X-Request-Id` header: quote it to support.

```json
{
  "error": {
    "message": "`resolution` must be one of: 480p, 720p, 1080p.",
    "type": "invalid_request_error",
    "code": "invalid_input"
  }
}
```

- `code` is stable: branch on it. `message` is written for people and can change.
- `type` groups codes: `invalid_request_error`, `authentication_error`, `permission_error`, `rate_limit_error`, `api_error`, `service_unavailable_error`.
- Some errors add fields beside `error` (`price_usd`, `wallet`, `limits`, `observed`, `plan`, `reset_at`, `key_limit`, `request_id`).
- `POST /v1/chat/completions` has a few codes of its own: [Text models](https://vidslab.ai/docs/text-models#errors).
- `429` and `503` answers carry a `Retry-After` header in seconds when there is a known wait.

| Status | Code | When | Fix |
| - | - | - | - |
| 400 | `invalid_json` | The body is not a JSON object. | Send a JSON object with `Content-Type: application/json`. |
| 400 | `invalid_request` | A field has the wrong type, is too long, or is not an input field at all. The message names the field. | Fix or remove that field. |
| 400 | `invalid_input` | The model does not take this input: a field it does not list, a value not in `values`, out of range, too many images, a missing required field. The message names the field and the allowed values. | Read `GET /v1/models/{id}` and send only its `params`. |
| 400 | `variant_unavailable` | This model is not offered with these options right now. The message lists the priced options. | Pick one of the listed options. |
| 400 | `invalid_limit`, `invalid_status`, `invalid_model`, `invalid_starting_after` | A query value of `GET /v1/generations` is not valid. | See [List generations](https://vidslab.ai/docs/get-the-result#list-generations). |
| 400 | `max_price_exceeded` | The price is over `max_price_usd`, the older name of the cap. `price_usd` has the price. | Use `max_cost_usd`. |
| 400 | `free_app_only` | The call asked for the free VidsLab 1.5 videos (`funding`). Free videos are for the VidsLab app; API and agent calls are paid. Nothing was held. | Leave out `funding` to run it as a paid generation. |
| 400 | `invalid_idempotency_key` | The `Idempotency-Key` is not 8 to 100 of `A-Z a-z 0-9 _ : . -`. | Send a valid key, such as a UUID. |
| 400 | `empty_file`, `upload_interrupted` | An upload has no bytes, or the connection ended before the whole file arrived. | Send the whole file as the request body. |
| 401 | `unauthorized` | The key is missing, unknown or revoked. | Send `Authorization: Bearer vidslab_sk_...` with a live key. |
| 401 | `key_expired` | The key's expiry date has passed. | Set a new expiry on the key under API keys, or create a new key. |
| 402 | `key_quota_exceeded` | The key reached its total safe-spend limit (it never resets). `key_limit` has the limit and what the key has used. | Raise the key's total limit, or use another key. |
| 403 | `ip_not_allowed` | The key has an IP allowlist and this request came from another address. | Add the address to the key's allowlist, or use another key. |
| 403 | `model_not_allowed` | The key's allowed models leave this model out (on the model page, the estimate, the quote and a generation), or a key limited to specific models asked for work that picks its own models. | Allow the model on the key, or use a key with All models. |
| 403 | `api_key_required` | Generations need a `vidslab_sk_` key; another kind of token was sent. | Use an API key from the dashboard. |
| 403 | `api_key_scope_forbidden` | The key is scoped and this call needs another scope. | Use a full-access key. |
| 403 | `developer_access_forbidden` | This account does not have API access yet. | Contact support@vidslab.ai. |
| 404 | `model_not_found` | No listed model has that id. | List ids with `GET /v1/models`. |
| 404 | `generation_not_found` | This account has no generation with that id. | Use a key of the account that started it. |
| 404 | `expired` | The generation passed its team's data retention period. | Start a new generation if you still need the result. |
| 404 | `output_not_found` | `/content/{n}` is past the files the generation made. | Use a smaller number. |
| 404 | `not_found` | No such endpoint. | Check the method and path. |
| 410 | `model_retired` | The model was taken out of the catalogue and can no longer be run. Generations you already made with it stay readable. | Use the model the message names, or pick one from `GET /v1/models`. |
| 405 | `method_not_allowed` | Wrong method for this path. | Use the method in the [Quickstart](https://vidslab.ai/docs/quickstart). |
| 409 | `not_ready` | `/content` was asked for before the generation succeeded. | Poll until `succeeded`, then retry after `Retry-After`. |
| 409 | `generation_failed` | `/content` was asked for a failed generation. | Read its `error`. |
| 413 | `request_too_large` | The JSON body is over 1 MB. | Send files as links or [uploads](https://vidslab.ai/docs/uploads), not inline. |
| 413 | `file_too_large` | An upload is over the limit for its kind. | Send a smaller file. |
| 415 | `unsupported_media_type` | An upload is not a picture, video or sound we take, or is not what its `Content-Type` says. | Send a supported type. |
| 422 | `max_cost_exceeded` | The call cannot run for `max_cost_usd` or less. `price_usd` has the price. | Raise `max_cost_usd`, or lower the resolution or duration. |
| 422 | `max_wait_exceeded` | The call is not expected to finish within `max_wait_s`. `estimated_seconds` is this call's expected time (about the 90th percentile, scaled to its length and resolution). | Raise `max_wait_s`. |
| 429 | `rate_limited` | Too many catalogue, quote or upload calls from your address or account (default for uploads: 600 a minute per account). | Wait for `Retry-After`. An upload's link can be used again, so a file needs no second upload. |
| 429 | `read_rate_limited` | This key read (polled, listed, fetched files or balance) over 6,000 times this minute. | Wait for `Retry-After`; poll every few seconds, or read many at once with `GET /v1/generations`. |
| 429 | `rate_limited` | Your account started 200 generations in the last 10 seconds (the default limit). Not queued. | Wait for `Retry-After`, then send it again. |
| 429 | `request_per_minute`, `request_per_minute_user` | Only on an account support has limited by hand: too many starts this minute. | Wait for `Retry-After`. |
| 429 | `request_per_day` | Your account reached its daily request limit. | Wait for `reset_at` (midnight UTC). |
| 429 | `api_wallet_exhausted` | The balance does not have room to reserve this price. `wallet` has the balance. | Add credit, or wait for running generations to finish. |
| 429 | `api_key_budget_exhausted` | This key reached its monthly budget. | Use another key, or wait for the next cycle. |
| 429 | `key_spend_limit_reached` | This key reached its hourly or daily safe-spend limit. `key_limit` says which (`limit`, `limit_cents`, `used_cents`, `needed_cents`, `resets_at`). | Wait for `Retry-After` (the next hour, or midnight UTC), raise the limit, or use another key. Retrying sooner never helps. |
| 429 | `too_many_uploads` | The account reached its concurrent upload limit (default: 64 uploads running per API process). | Wait for `Retry-After`, then send it again when one finishes. |
| 429 | `daily_upload_limit` | Daily upload bytes are unlimited by default. This error only occurs when a deployment cap is configured and the upload would exceed it for the UTC day. | Wait for `Retry-After`, or send links. |
| 503 | `api_wallet_reconciliation_required` | The balance is held for a billing review. | Contact support. Do not retry until it is cleared. |
| 503 | `deposits_paused` | Adding credit is paused for a short time. Nothing was charged. Your balance and running generations are not affected. | Try again later. `GET /v1/balance` says `deposits_paused: false` once it is open again. |
| 500 | `api_error` | Something went wrong on our side. | Retry with the same `Idempotency-Key` after a short wait. |
| 502 | `internal_error`, `unavailable` | The API could not be reached, or could not complete the answer. For a `POST` the message says when it may have started anyway. | Retry with the same `Idempotency-Key` after a short wait: the same key never starts a second job. Without one, check `GET /v1/generations` first. |

A model that is busy, or whose routes all turn a call away, is not a request error: the generation is accepted and ends `failed` with `model_busy` or `all_routes_failed` (`retryable: true`), free. See [Why a generation failed](https://vidslab.ai/docs/why-a-generation-failed).

On a wholesale account, a generation that was accepted and was still waiting in our line when its `max_wait_s` passed, with no route able to start it then, ends `failed` with `max_wait_exceeded` and the message "No route could start this call in time". It is free. See [Submit a generation](https://vidslab.ai/docs/submit-a-generation).


## Retrying safely

- Retry `5xx` and `429` after the `Retry-After` wait (or a short backoff). Retry other `4xx` errors only after you change the request.
- Always send an `Idempotency-Key` on `POST /v1/generations`. A retry with the same key returns the generation the first call made, so a lost answer never starts a second, paid one.
- A failed generation is final. To try again, submit a new one with a new `Idempotency-Key`.
