---
id: contract-checker
kind: Agent
title: "AI Contract Review Agent: Contract Checker"
description: "An AI contract review agent: it checks each supplier contract against your own rules, quotes the clauses it flags, and legal decides. No legal advice."
---

### Who it is for
In-house counsel, buyers and finance teams who read supplier contracts against the same company rules every time.

### What it does
1. You give it a supplier contract, as a text PDF or a Word file.
2. It compares every clause with your Contract Playbook. For each rule, the Playbook says what is standard, what is an acceptable fallback and what is a red line.
3. It quotes each clause it flags and gives the contract a level.
4. It recalls earlier reviews with the same supplier.
5. It asks when something is unclear.
6. It drafts the note to the supplier and saves the review in a table.

### Example
You send a maintenance contract. The agent answers with the flagged clauses, each one quoted next to the rule it breaks, the level of the contract, and a draft note to the supplier.

### What a person decides
Legal decides on a card: approve, ask for changes, or do not sign. Nothing is sent to the supplier by the agent.

### What it does not do
It gives no legal advice: it compares wording with your rules. It stops on a scanned file it cannot read.

### Make it yours
It comes with sample data for a fictional kitchen maker: a Playbook, a list of suppliers and past reviews. Replace them with your own.

### What you need
An Agentivity workspace and your own AI model account.
