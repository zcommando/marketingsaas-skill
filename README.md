# MarketingSaaS

You built your SaaS with AI. This skill helps you get customers.

It reads your app and tells you who your customer is, why they'd pick you over similar apps, where to find them and what to change on your page. Then it writes a first message to send and picks one or two things to do this week, from what other small SaaS founders did in 2025 and 2026. It never posts or sends anything.

## Install

**Claude Code**

```
/plugin install marketingsaas --marketplace zcommando/marketingsaas-skill
```

**Claude on the web or desktop.** Download [marketingsaas.zip](https://github.com/zcommando/marketingsaas-skill/releases/latest/download/marketingsaas.zip). In Claude, open Plugins, choose Add, then Upload plugin. The [install page](https://www.marketingsaas.com/skill) has the steps.

Then ask: *How do I get customers for this?*

**Any other coding agent, or nothing to install.** Paste this into it:

```
Help me get customers for my SaaS by following the instructions at https://www.marketingsaas.com/prompt.md
```

It has the same rules and plays. We have tested it with Claude only so far.

## What it reads and sends

It reads your README, page copy, pricing and sign-up steps, inside your own Claude session. It sends nothing to us. The plays are a text file in the skill, so the skill opens nothing on our site. It may search the web for rival apps and places to find customers. There are no ads, no paid placements and no tracking.

## The plays

All of them are in [plays.md](skills/marketingsaas/plays.md) and at [marketingsaas.com](https://www.marketingsaas.com), which also has a directory of tools and pros with paid spots. None of that is in the skill.

Results are as reported by each source. Nobody has audited them, and most are stories of things that worked. Each play has a date and says what its story leaves out.

To get new plays, run `claude plugin update marketingsaas@marketingsaas-plays`, or download the zip again. To send a play or a correction, use [this form](https://www.marketingsaas.com/about).

## For the maintainer

`scripts/update.mjs` copies the rules (`SKILL.md`) and the plays from the site, so change them there. Edits made here are overwritten. The "Update and release" action runs it every Monday, raises the version if anything changed, and makes the zip. GitHub pauses scheduled actions after 60 quiet days, so run it by hand after adding a play.

MIT license. Works with Claude. Not made or endorsed by Anthropic.
