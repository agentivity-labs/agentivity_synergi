---
id: shopping-lab
kind: Team
title: "AI Shopping Assistant Team: Shopping Lab"
description: "An AI shopping assistant made of nine agents: it asks what you need, reads the stores, compares the same products and writes a visual report."
---

### Who it is for
Builders who want to see, and reuse, a team of agents where each agent has one job, from understanding the need to writing the report.

### What it does
Nine agents, each with its own job:

1. The **Needs Analyst** turns a vague wish into a confirmed brief: product, budget, must-haves, priorities.
2. The **Query Planner** prepares the search for each store.
3. Two **scouts**, one per store, read the store's own pages: prices, ratings, reviews, images, specifications.
4. The **Product Matcher** finds the same product across stores and keeps its best offer.
5. The **Spec Normalizer** builds a side-by-side comparison in the same units. It never fills a gap with a guess.
6. The **Customer Reviews Analyst** says what buyers think, and where to be careful.
7. The **Scoring Analyst** scores each product with a script, never by estimation.
8. The **Report Writer** writes the report, then answers the shopper's questions about it. A question about a score goes to the Scoring Analyst, with no new search.

### Example
The shopper writes: "Quiet headphones under $250." After the brief is confirmed, the team returns a verdict, the top picks with photos, price and radar charts, the comparison, the watch-outs and the sources.

### What a person decides
The shopper confirms the brief before any store is read, and makes the choice at the end.

### Make it yours
Today the team reads two US stores. Add a scout for each store you want to cover.

### What you need
An Agentivity workspace and your own AI model account.
