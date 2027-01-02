# Approved Articles

Add approved website articles in this folder as `*.article.md` files.
Only articles merged into `main` (and without `draft: true`) are published to the site.

## Supported `section` values

- `Accounting`
- `Finance`
- `AI` *(also accepts `AI-technologie`)*
- `Semiconductors`
- `DeFi`

## Front matter format

```markdown
---
id: unique-article-slug
section: DeFi
title: Article title
author: World of Finance
date: 2027-01-02
tags: DeFi, Stablecoins, TVL
related: existing-article-id
draft: false
---

First paragraph of the article.

Second paragraph of the article.
```

## Notes

- `id`, `author`, `tags`, `related`, and `draft` are optional (`id` defaults to the filename without `.article.md`).
- Set `draft: true` to keep an article hidden until you are ready to publish it.
- Articles are automatically sorted newest-first by `date` (`YYYY-MM-DD`).
