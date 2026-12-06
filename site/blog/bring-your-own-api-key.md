---
date: 2026-06-18
---

# Bring Your Own API Key

The Assistant's chat lets you work with your data by asking questions in plain language. Today, DPUse answers those questions with AI models from Anthropic and OpenAI, using DPUse's own account with each service. We plan to let you bring your own key instead. This post explains what that means and why it matters.

## Know how the chat works today

When you send a message in the chat, it goes to DPUse's server, which passes it to the AI model you've chosen. You can pick the model from the list in the chat. The model can use the same tools as the Studio, such as looking at your connections and previewing their items.

The server uses DPUse's own API keys. An **API key** is a secret code that identifies an account with an AI service. The service bills that account for each question it answers.

## See why your own key matters

Bringing your own key means the chat uses your account with the AI service, not DPUse's. That gives you more control:

- **Your agreement**: Many organisations already have an agreement with an AI provider that covers how their data is handled. With your own key, the chat works under that agreement.
- **Your costs**: You pay the AI provider directly, at your own rates, and see the cost in your own account.
- **Your choice of model**: You can use the models your account has access to, including any your organisation has approved.
- **Your limits**: Your usage depends on your own account's limits, not on a shared allowance.

## Know what's planned

Bringing your own key isn't available yet. Until it is, the chat uses DPUse's own keys. Even with your own key, your messages will still pass through DPUse's server on their way to the AI service, but the service will handle them under your account.

As with everything else in DPUse, the aim is to keep you in control of your data and the services that handle it. To learn how DPUse keeps your records on your own computer, read [Local First & Data without SaaS](./local-first-data-without-saas).
