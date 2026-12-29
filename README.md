# MarketingSaaS

You built it. This skill helps you find the first people to use it.

It reads your project, asks up to three questions and picks up to three marketing plays that fit. Each play is something a named product did, with the result it reported and a link to the original account. Then it drafts your first step. It never posts or sends anything.

## Install

**Claude Code**

```
/plugin install marketingsaas --marketplace zcommando/marketingsaas-skill
```

**Claude on the web or desktop.** Download [marketingsaas.zip](https://github.com/zcommando/marketingsaas-skill/releases/latest/download/marketingsaas.zip). In Claude, open Plugins, choose Add, then Upload plugin. The [install page](https://www.marketingsaas.com/skill) has the steps.

Then ask: *I built this. How do I get people to use it?*

**Any other coding agent, or nothing to install.** Paste this into it:

```
Help me find my first users by following the instructions at https://www.marketingsaas.com/prompt.md
```

It has the same rules and plays. We have tested it with Claude only so far.

## What it reads and sends

It reads your README, page copy, pricing and sign-up steps, inside your own Claude session. It sends nothing to us. The plays are a text file in the skill, so the installed skill makes no network requests. There are no ads, no paid placements and no tracking.

## The plays

All of them are in [plays.md](skills/marketingsaas/plays.md) and at [marketingsaas.com](https://www.marketingsaas.com), which also has a directory of tools and pros with paid spots. None of that is in the skill.

Results are as reported by each source. Nobody has audited them, and most are stories of things that worked. Each play says what the account leaves out.

To get new plays, run `claude plugin update marketingsaas@marketingsaas-plays`, or download the zip again. To send a play or a correction, use [this form](https://www.marketingsaas.com/about).

## For the maintainer

`scripts/update.mjs` copies the rules (`SKILL.md`) and the plays from the site, so change them there. Edits made here are overwritten. The "Update and release" action runs it every Monday, raises the version if anything changed, and makes the zip. GitHub pauses scheduled actions after 60 quiet days, so run it by hand after adding a play.

MIT license. Works with Claude. Not made or endorsed by Anthropic.
