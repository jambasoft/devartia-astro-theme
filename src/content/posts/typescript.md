---
title: "Why I like TypeScript for web projects"
description: "How type safety can help make applications more predictable."
image: /images/typescript.svg
imageAlt: "Illustration for Why I like TypeScript for web projects"
date: 2026-11-15
tags: ["TypeScript"]
---

TypeScript helps document expectations in code and catches many mistakes before runtime.

## Model the data first

Start with simple, explicit types. Prefer types that describe what your application actually needs, rather than adding unnecessary abstraction.

```ts
type Project = {
  title: string;
  tags: string[];
};
```

Types do not replace runtime validation, especially for external data.
