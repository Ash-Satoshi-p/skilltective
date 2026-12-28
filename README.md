# Skilltective

**The right AI skill, right inside your chat.** Skilltective reads what you ask, searches more than half a million public Agent Skills (`SKILL.md` files) and suggests the one that fits. It works in Claude, ChatGPT and Copilot, and on [skilltective.com](https://www.skilltective.com). Free, no account needed.

![A pixelated detective finds one golden block in a city of AI skills](site/share.jpg)

## Use it

| Where | How |
|---|---|
| Claude | [Open Claude with everything filled in](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Skilltective&connectorUrl=https%3A%2F%2Fwww.skilltective.com%2Fmcp), then choose Continue and Add |
| ChatGPT | Plugins, the plus button, Add custom MCP server, paste `https://www.skilltective.com/mcp`, no authentication |
| VS Code and other MCP clients | Streamable HTTP server at `https://www.skilltective.com/mcp` |
| Website | Type your task on [skilltective.com](https://www.skilltective.com) and copy the skill |

Then ask your question as you always do, or say "Which skill fits this?".

## How it works

1. Your chat describes the task in one plain sentence, without names or confidential details.
2. The search engine returns at most twelve candidates. It understands 21 languages and runs without any AI model or outside service.
3. Your chat compares the candidates and shows the best one on a card, with the reason, the maker, the GitHub stars and any warnings.
4. Nothing is used until you choose it.

In our tests, the first suggestion was right for 342 of 350 new requests. A simulated AI chat chose the skill and a second AI judged that choice, so your own chat may now and then choose differently.

## What is in this repository

| Folder | What it does |
|---|---|
| `core/` | Search engine, languages and safety rules |
| `server/` | MCP server, suggestion card, website API, adding skills from GitHub |
| `site/` | Website |
| `extension/`, `skill/` | Browser extension and a stand-alone Claude skill |
| `editorial/` | Hand-picked skills per task |
| `scripts/` | Build scripts for the library, the pages and the packages |
| `supabase/`, `vercel/` | Database and hosting |
| `test/` | Tests |

The library itself (about 100 MB) is not in this repository. Build it with `scripts/build-library.js`, which reads public skill lists and GitHub repositories. Most tests need the library too. Comments in the code are in Dutch.

## Run it yourself

For non-commercial use, see the licence below.

```bash
npm install
node --max-old-space-size=5600 scripts/build-library.js <folder with sources>
npm start
```

For hosting, `npm run vercel` makes a package for Vercel. The database is optional and stores ratings, usage counts and added skills. Settings go in environment variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `STATS_KEY`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`. Never commit them.

## Add your skill

Go to [skilltective.com/#add](https://www.skilltective.com/#add), connect your GitHub or paste a link. Then show it:

```markdown
[![Find it on Skilltective](https://www.skilltective.com/badge.svg)](https://www.skilltective.com/s/YOUR-SKILL-NAME)
```

## Help out

Found a wrong suggestion? Open an issue with your request, the skill you got and the skill you expected. Better words for a language are very welcome: see `core/lang/`.

By sending in a change, you confirm that you made it yourself, and you allow Skilltective to use, change and license it for any purpose, also commercially.

## Licence

The source code is public under the [PolyForm Noncommercial licence](LICENSE.md). You may read, use, change and share it for any purpose that is not commercial. You may not sell it or use it to make money. Do you want to use the code in a business? Write to support@skilltective.com for a commercial licence.

Using [skilltective.com](https://www.skilltective.com) and adding Skilltective to your chat is free for everyone, companies included.

Skills belong to their makers and keep their own licence. Three.js is MIT licensed. The fonts Funnel Display, Funnel Sans and Pixelify Sans are under the SIL Open Font License. Claude, ChatGPT and Copilot belong to their owners, and this project is independent of them.
