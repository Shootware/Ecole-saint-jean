# Skills Guide — moncollege

Ce document référence tous les skills installés dans `~/.claude/skills/` et explique comment les utiliser pour ce projet Next.js.

---

## 📦 Skills Installés

| Skill | Description | Commande / Invocation |
|-------|-------------|----------------------|
| **apple-design** | Apple HIG review (accessibilité, conventions iOS/macOS, Liquid Glass, craft) | `/skill apple-design` ou `Skill("apple-design")` |
| **ui-ux-pro-max** | Design intelligence data-driven (80 styles, 194 palettes, 74 fonts, 25 charts, 23 stacks) | `/skill ui-ux-pro-max` ou `python3 scripts/search.py "query" --domain style` |
| **hallmark** | Design skill anti-AI-slop (50 thèmes matériaux, redesign, sloplint, photos réelles) | `/hallmark "prompt"` · `/hallmark redesign ./path` · `/hallmark audit ./path` |
| **impeccable** | Vocabulaire design précis (24 commandes, détecteur 62 règles, live mode browser) | `/impeccable init` · `/impeccable critique` · `/impeccable bolder` · `/impeccable live` |
| **playwright-cli** | Browser automation token-efficient pour agents (E2E, debug, mock, tracing) | `playwright-cli open url` · `playwright-cli click` · `playwright-cli show` |
| **claude-seo** (29 skills) | SEO audit complet (technical, content, schema, GEO, local, ecommerce, drift) | `/seo audit url` · `/seo geo url` · `/seo schema url` · `/seo drift baseline` |

---

## 🎯 Workflows Recommandés
  
### 1. Nouveau design / landing page
```bash
# 1. Contexte produit
/impeccable init                    # Crée PRODUCT.md

# 2. Exploration styles (choisir une approche)
/hallmark "landing page for moncollege"        # Thème matériel + personality
# OU
/skill ui-ux-pro-max
python3 ~/.claude/skills/ui-ux-pro-max/scripts/search.py "saas landing" --domain style --design-system --preview

# 3. Review Apple HIG si mobile-first
/skill apple-design
# → charge accessibility.md, layout.md, designing-for-ios.md, etc.

# 4. Polish & quality gates
/impeccable critique the hero
/impeccable polish the pricing cards
/impeccable audit https://localhost:3000
```

### 2. Redesign page existante
```bash
# Audit existant
/hallmark audit ./src/app/page.tsx
/impeccable audit ./src/app/page.tsx

# Redesign préservant contenu/wiring
/hallmark redesign ./src/app/page.tsx
# ou itératif avec Impeccable
/impeccable bolder the hero
/impeccable quieter the footer
/impeccable layout the pricing section
```

### 3. Tests E2E / Browser Automation
```bash
# Dashboard visuel
playwright-cli show

# Script de test rapide
playwright-cli open https://localhost:3000
playwright-cli click "button:has-text('Connexion')"
playwright-cli fill "input[name='email'" "test@example.com"
playwright-cli screenshot
playwright-cli tracing-stop trace.zip
```

### 4. SEO Audit Complet
```bash
# Setup (une seule fois)
/seo setup

# Audit full site (17 agents parallèles ~10-15 min)
/seo audit https://ton-site.com

# Audits ciblés
/seo technical https://ton-site.com      # Technical SEO 9 catégories
/seo geo https://ton-site.com            # AI Overviews / GEO readiness
/seo schema https://ton-site.com         # Schema.org JSON-LD
/seo content https://ton-site.com        # E-E-A-T, thin content
/seo images https://ton-site.com         # Optimisation images
/seo sitemap https://ton-site.com        # Sitemap XML
/seo drift baseline https://ton-site.com # Baseline pour monitoring

# Post-deploy
/seo drift compare https://ton-site.com  # Détecte régressions
```

### 5. Content Strategy / Blog
```bash
/seo cluster "mot-clé principal"         # Clustering sémantique SERP
/seo content-brief "sujet article"       # Brief compétitif avec word counts
/seo plan saas                           # Stratégie SEO SaaS
/seo flow                                # Framework FLOW (41 prompts)
```

---

## 🔧 Commandes Utiles au Quotidien

### Design System & Tokens
```bash
# ui-ux-pro-max : générer design system complet
python3 ~/.claude/skills/ui-ux-pro-max/scripts/search.py "moncollege" \
  --design-system --variance 6 --motion 5 --density 4 --preview --persist

# Hallmark : thème unique pour une page
/hallmark custom "dashboard professeur"   # Sans thème, direction.md only
```

### Accessibilité & Quality Gates
```bash
# Apple HIG accessibility lens
/skill apple-design
# → lit accessibility.md, typography.md, color.md, motion.md

# Impeccable detector (62 règles déterministes)
npx impeccable detect src/                # Scan fichiers source
npx impeccable detect http://localhost:3000  # Scan page rendue (browser)
npx impeccable detect --github src/       # Annotations GitHub Actions
```

### Performance & Core Web Vitals
```bash
# Données réelles Google (besoin API keys via /seo google setup)
/seo google pagespeed https://ton-site.com
/seo google crux https://ton-site.com

# Lighthouse multi-pages (extension)
/seo unlighthouse https://ton-site.com
```

---

## 📁 Structure des Skills (référence)

```
~/.claude/skills/
├── apple-design/
│   ├── SKILL.md
│   └── references/hig/           # 124 fichiers HIG (accessibility.md, buttons.md, liquid-glass.md...)
├── ui-ux-pro-max/
│   ├── SKILL.md
│   ├── data/                     # 16 CSV (styles, colors, typography, charts, icons, motion...)
│   └── scripts/search.py         # CLI search engine
├── hallmark/
│   ├── SKILL.md
│   ├── references/
│   │   ├── themes/               # 51 thèmes (dusk.md, cobalt.md, studio.md...)
│   │   ├── gates.md              # 38K - Floor/Reflex/Finish rules
│   │   ├── craft.md, layout.md, flow.md...
│   └── scripts/sloplint.mjs      # Lint browser (Puppeteer)
├── impeccable/
│   ├── SKILL.md
│   └── reference/                # 40+ playbooks (critique.md, bolder.md, audit.md, live.md...)
├── playwright-cli/
│   ├── SKILL.md
│   └── references/
└── seo/ + 28 sous-skills/
    ├── SKILL.md (hub)
    ├── seo-technical/, seo-content/, seo-schema/, seo-geo/, seo-audit/, etc.
    └── references/thinking-framework.md
```

---

## 💡 Bonnes Pratiques

| Situation | Skill Principal | Complément |
|-----------|----------------|------------|
| Nouvelle page from scratch | `hallmark` ou `impeccable init` | `ui-ux-pro-max` pour tokens, `apple-design` si mobile |
| Redesign existant | `hallmark redesign` + `impeccable critique` | `impeccable live` pour itérer en browser |
| Design system cohérent | `ui-ux-pro-max --design-system` | `impeccable extract` pour patterns |
| Accessibilité stricte | `apple-design` (Lens 1) | `impeccable audit` (P0-P3) |
| SEO launch checklist | `/seo audit` + `/seo geo` | `/seo drift baseline` |
| Debug visuel / E2E | `playwright-cli show` | `/seo visual` (dans audit) |
| Content briefs blog | `/seo content-brief` + `/seo cluster` | `/seo flow` |

---

## 🚀 Quick Start pour ce Projet

```bash
# 1. Context produit (une fois)
/impeccable init

# 2. Design homepage
/hallmark "homepage moncollege - plateforme éducative pour collégiens"

# 3. Polish
/impeccable critique the hero
/impeccable polish the navigation

# 4. SEO baseline
/seo setup
/seo audit https://localhost:3000
/seo drift baseline https://localhost:3000

# 5. Tests E2E
playwright-cli open https://localhost:3000
playwright-cli show
```

---

## 📚 Ressources Externes

| Skill | Doc / Site |
|-------|------------|
| apple-design | `references/hig-lookup.md` (table of contents) |
| ui-ux-pro-max | https://uupm.cc |
| hallmark | https://usehallmark.com |
| impeccable | https://impeccable.style/docs |
| playwright-cli | `playwright-cli --help` |
| claude-seo | https://claude-seo.md |

---

*Fichier généré automatiquement — met à jour quand de nouveaux skills sont ajoutés.*