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

<details>
<summary><b>Default</b> (171 operations)</summary>

- Put Associate Approved Origin
- Put Associate Bot
- Post Disassociate Bot
- Put Associate Default Vocabulary
- Put Associate Instance Storage Config
- Put Associate Lambda Function
- Put Associate Lex Bot
- Put Associate Phone Number Contact Flow
- Post Associate Queue Quick Connects
- Post Associate Routing Profile Queues
- Put Associate Security Key
- Post Claim Phone Number
- Put Create Agent Status
- Get List Agent Statuses
- Put Create Contact Flow
- Put Create Contact Flow Module
- Put Create Hours Of Operation
- Put Create Instance
- Get List Instances
- Put Create Integration Association
- Get List Integration Associations
- Post Create Participant
- Put Create Queue
- Put Create Quick Connect
- Get List Quick Connects
- Put Create Routing Profile
- Post Create Rule
- Get List Rules
- Put Create Security Profile
- Put Create Task Template
- Get List Task Templates
- Put Create Traffic Distribution Group
- Put Create Use Case
- Get List Use Cases
- Put Create User
- Put Create User Hierarchy Group
- Post Create Vocabulary
- Delete Contact Flow
- Get Describe Contact Flow
- Delete Contact Flow Module
- Get Describe Contact Flow Module
- Delete Hours Of Operation
- Get Describe Hours Of Operation
- Post Update Hours Of Operation
- Delete Instance
- Get Describe Instance
- Delete Integration Association
- Delete Quick Connect
- Get Describe Quick Connect
- Delete Rule
- Get Describe Rule
- Put Update Rule
- Delete Security Profile
- Get Describe Security Profile
- Post Update Security Profile
- Delete Task Template
- Get Task Template
- Post Update Task Template
- Delete Traffic Distribution Group
- Get Describe Traffic Distribution Group
- Delete Use Case
- Delete User
- Get Describe User
- Delete User Hierarchy Group
- Get Describe User Hierarchy Group
- Post Delete Vocabulary
- Get Describe Agent Status
- Post Update Agent Status
- Get Describe Contact
- Post Update Contact
- Get Describe Instance Attribute
- Post Update Instance Attribute
- Get Describe Instance Storage Config
- Delete Disassociate Instance Storage Config
- Post Update Instance Storage Config
- Get Describe Phone Number
- Delete Release Phone Number
- Put Update Phone Number
- Get Describe Queue
- Get Describe Routing Profile
- Get Describe User Hierarchy Structure
- Post Update User Hierarchy Structure
- Get Describe Vocabulary
- Delete Disassociate Approved Origin
- Delete Disassociate Lambda Function
- Delete Disassociate Lex Bot
- Delete Disassociate Phone Number Contact Flow
- Post Disassociate Queue Quick Connects
- Post Disassociate Routing Profile Queues
- Delete Disassociate Security Key
- Post Dismiss User Contact
- Get Contact Attributes
- Post Get Current Metric Data
- Post Get Current User Data
- Get Federation Token
- Post Get Metric Data
- Post Get Metric Data v2
- Get Traffic Distribution
- Put Update Traffic Distribution
- Get List Approved Origins
- Get List Bots
- Get List Contact Flow Modules
- Get List Contact Flows
- Get List Contact References
- Post List Default Vocabularies
- Get List Hours Of Operations
- Get List Instance Attributes
- Get List Instance Storage Configs
- Get List Lambda Functions
- Get List Lex Bots
- Get List Phone Numbers
- Post List Phone Numbers v2
- Get List Prompts
- Get List Queue Quick Connects
- Get List Queues
- Get List Routing Profile Queues
- Post Update Routing Profile Queues
- Get List Routing Profiles
- Get List Security Keys
- Get List Security Profile Permissions
- Get List Security Profiles
- Get List Tags For Resource
- Post Tag Resource
- Get List Traffic Distribution Groups
- Get List User Hierarchy Groups
- Get List Users
- Post Monitor Contact
- Put User Status
- Post Replicate Instance
- Post Resume Contact Recording
- Post Search Available Phone Numbers
- Post Search Queues
- Post Search Routing Profiles
- Post Search Security Profiles
- Post Search Users
- Post Search Vocabularies
- Put Start Chat Contact
- Post Start Contact Recording
- Post Start Contact Streaming
- Put Start Outbound Voice Contact
- Put Start Task Contact
- Post Stop Contact
- Post Stop Contact Recording
- Post Stop Contact Streaming
- Post Suspend Contact Recording
- Post Transfer Contact
- Delete Untag Resource
- Post Update Contact Attributes
- Post Update Contact Flow Content
- Post Update Contact Flow Metadata
- Post Update Contact Flow Module Content
- Post Update Contact Flow Module Metadata
- Post Update Contact Flow Name
- Post Update Contact Schedule
- Put Update Participant Role Config
- Post Update Queue Hours Of Operation
- Post Update Queue Max Contacts
- Post Update Queue Name
- Post Update Queue Outbound Caller Config
- Post Update Queue Status
- Post Update Quick Connect Config
- Post Update Quick Connect Name
- Post Update Routing Profile Concurrency
- Post Update Routing Profile Default Outbound Queue
- Post Update Routing Profile Name
- Post Update User Hierarchy
- Post Update User Hierarchy Group Name
- Post Update User Identity Info
- Post Update User Phone Config
- Post Update User Routing Profile
- Post Update User Security Profiles

</details>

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
