# @n8n-dev/n8n-nodes-amazonaws-connect

![amazonaws-connect Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-connect.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-connect)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-connect API integrations by hand.**

Every time you connect n8n to amazonaws-connect, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-connect took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-connect
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-connect`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-connect API** → paste your API key
3. Drag the **amazonaws-connect** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Default | Put associate approved origin, Put associate bot, Post disassociate bot, Put associate default vocabulary, Put associate instance storage config, Put associate lambda function, Put associate lex bot, Put associate phone number contact flow, Post associate queue quick connects, Post associate routing profile queues, Put associate security key, Post claim phone number, Put create agent status, Get list agent statuses, Put create contact flow, Put create contact flow module, Put create hours of operation, Put create instance, Get list instances, Put create integration association, Get list integration associations, Post create participant, Put create queue, Put create quick connect, Get list quick connects, Put create routing profile, Post create rule, Get list rules, Put create security profile, Put create task template, Get list task templates, Put create traffic distribution group, Put create use case, Get list use cases, Put create user, Put create user hierarchy group, Post create vocabulary, Delete contact flow, Get describe contact flow, Delete contact flow module, Get describe contact flow module, Delete hours of operation, Get describe hours of operation, Post update hours of operation, Delete instance, Get describe instance, Delete integration association, Delete quick connect, Get describe quick connect, Delete rule, Get describe rule, Put update rule, Delete security profile, Get describe security profile, Post update security profile, Delete task template, Get task template, Post update task template, Delete traffic distribution group, Get describe traffic distribution group, Delete use case, Delete user, Get describe user, Delete user hierarchy group, Get describe user hierarchy group, Post delete vocabulary, Get describe agent status, Post update agent status, Get describe contact, Post update contact, Get describe instance attribute, Post update instance attribute, Get describe instance storage config, Delete disassociate instance storage config, Post update instance storage config, Get describe phone number, Delete release phone number, Put update phone number, Get describe queue, Get describe routing profile, Get describe user hierarchy structure, Post update user hierarchy structure, Get describe vocabulary, Delete disassociate approved origin, Delete disassociate lambda function, Delete disassociate lex bot, Delete disassociate phone number contact flow, Post disassociate queue quick connects, Post disassociate routing profile queues, Delete disassociate security key, Post dismiss user contact, Get contact attributes, Post get current metric data, Post get current user data, Get federation token, Post get metric data, Post get metric data v 2, Get traffic distribution, Put update traffic distribution, Get list approved origins, Get list bots, Get list contact flow modules, Get list contact flows, Get list contact references, Post list default vocabularies, Get list hours of operations, Get list instance attributes, Get list instance storage configs, Get list lambda functions, Get list lex bots, Get list phone numbers, Post list phone numbers v 2, Get list prompts, Get list queue quick connects, Get list queues, Get list routing profile queues, Post update routing profile queues, Get list routing profiles, Get list security keys, Get list security profile permissions, Get list security profiles, Get list tags for resource, Post tag resource, Get list traffic distribution groups, Get list user hierarchy groups, Get list users, Post monitor contact, Put user status, Post replicate instance, Post resume contact recording, Post search available phone numbers, Post search queues, Post search routing profiles, Post search security profiles, Post search users, Post search vocabularies, Put start chat contact, Post start contact recording, Post start contact streaming, Put start outbound voice contact, Put start task contact, Post stop contact, Post stop contact recording, Post stop contact streaming, Post suspend contact recording, Post transfer contact, Delete untag resource, Post update contact attributes, Post update contact flow content, Post update contact flow metadata, Post update contact flow module content, Post update contact flow module metadata, Post update contact flow name, Post update contact schedule, Put update participant role config, Post update queue hours of operation, Post update queue max contacts, Post update queue name, Post update queue outbound caller config, Post update queue status, Post update quick connect config, Post update quick connect name, Post update routing profile concurrency, Post update routing profile default outbound queue, Post update routing profile name, Post update user hierarchy, Post update user hierarchy group name, Post update user identity info, Post update user phone config, Post update user routing profile, Post update user security profiles |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-connect docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-connect OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-connect** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-connect API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
