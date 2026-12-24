---
layout: default
title: AI setup
description: How AI explanations work in iScript. If your iPhone supports them, there’s nothing to set up; on other devices, you can get sentence explanations with a Google Gemini key.
permalink: /api-en/
locale: en_US
page_id: api
---

> Listening, practice, review and the word list all work without AI. Some built-in scripts also come with ready-made explanations.

## What AI adds

- Sentence explanations (words, grammar, when people say it)
- Similar example sentences, and formal and casual versions
- Answers to your questions about a sentence
- Talk with AI: a role-play of the situation in your script, with corrections at the end
- Missing translations filled in for the scripts you import

## Two ways to use AI

| | The iPhone’s AI | Gemini key |
| :-- | :-- | :-- |
| Setup | None | Get a key and enter it |
| Sentence explanations | Yes | Yes |
| Listening with a Gemini voice | No | Yes |
| Examples, formal and casual versions, questions | Yes | No |
| Talk with AI | Yes | No |

### The iPhone’s AI

It works on an iPhone that supports Apple Intelligence (iOS 27 or later). Starting with iOS 27, Apple Intelligence is always on, so there is nothing to turn on, nothing to set up in the app, and no key.

Apple limits how much you can use it each day. When you reach the limit, the app tells you when you can use it again.

### A Gemini key

It is optional. Connecting one changes two things.

- Sentences are read in a Gemini voice, which sounds more natural than the device voice.
- When the iPhone’s AI isn’t available (your iPhone doesn’t support it, or you’ve reached the day’s limit), Gemini writes the sentence explanations.

## Getting a Gemini key (optional)

1. Open [Google AI Studio](https://aistudio.google.com/app/apikey) and sign in with your Google account.
2. Tap **Create API key**.
3. Copy the key.
4. In iScript, go to **Settings** → **Gemini key**, paste it and save.

The key is kept only in your iPhone’s Keychain. It is not included in backup files or support emails and is never sent to us. If you remove the key, your sentences are no longer sent to Google.

## Questions

### Is a Gemini key free?

Google AI Studio has a free tier. Limits and prices are set by Google, so check what Google says when you create the key.

### I entered a key but still don’t get explanations.

Make sure there’s no extra space before or after the key. If that doesn’t help, create a new one. If the Gemini key row in Settings says “Connected,” it’s working.

### Where are my sentences sent?

With the iPhone’s AI, to Apple’s servers; with a Gemini key, to Google. The details are in the [privacy policy](/privacy-en/).
