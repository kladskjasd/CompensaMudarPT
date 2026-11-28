# Compensa Mudar? — Simulador Telecom PT

[Português (PT-PT)](#português-pt-pt) · [English (EN)](#english-en)

---

## Português (PT-PT)

Simulador web estático para consumidores em Portugal verificarem se compensa pagar a penalização de saída antecipada (*fidelização*) do contrato atual para mudar para uma operadora low-cost (**DIGI**, **WOO**, **UZO** ou **Amigo**).

- **Idioma predefinido:** Português (`PT-PT`), com seletor para **EN**.
- **Tema:** Modo claro e modo escuro (respeita `prefers-color-scheme` e guarda a preferência em `localStorage`).
- **Sem servidor:** 100% HTML/CSS/JS estático alimentado por [`data/prices.json`](data/prices.json), atualizado semanalmente via GitHub Actions.

### Funcionalidades

- **Contrato atual e penalização:**
  - Introduzir o valor exato da penalização da fatura, **ou**
  - Estimar o teto legal ao abrigo da **Lei n.º 16/2022** (50% no 1.º ano / 30% no 2.º ano ou refidelização, limitado pela *vantagem conferida* proporcional).
- **Serviços combináveis:**
  - Seletores independentes para **Internet Fixa (Fibra)**, **TV** e **Telemóvel (5G)** (`1` a `6` cartões).
  - Contabiliza **descontos de combinação e multicartão** (ex.: tarifário Ilimitado + DIGI TV mais baratos com Fibra na DIGI, e pacotes combinados na WOO/UZO/Amigo).
  - Alerta automático quando a mudança ocorre dentro do mesmo grupo (ex.: MEO → UZO, NOS → WOO, Vodafone → Amigo) durante o período de fidelização.
- **Análise de retorno e gráfico:**
  - Comparação lado a lado das 4 operadoras low-cost.
  - Gráfico SVG de custo acumulado a 24 meses com indicação do mês de retorno (*break-even*).

### Estrutura do Projeto

```text
.
├── index.html                        # Estrutura da app (PT-PT por defeito + EN)
├── styles.css                        # CSS responsivo + modo escuro
├── app.js                            # Lógica de cálculo, i18n e gráfico SVG
├── data/
│   └── prices.json                   # Preços, pacotes combinados e datas de verificação
├── scripts/
│   └── scrape_prices.py              # Scraper semanal sem dependências (DIGI, WOO, UZO)
└── .github/
    └── workflows/
        └── scrape-prices.yml         # Tarefa semanal à segunda-feira (06:00 UTC)
```

### Executar Localmente

Como o `app.js` carrega `./data/prices.json` via `fetch`, sirva a pasta por HTTP em vez de abrir o `index.html` diretamente por `file://`:

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.

### Atualizar Preços (Scraper)

O script usa apenas a biblioteca padrão do Python 3.12 (não precisa de `pip install`):

```bash
# Simulação (imprime o JSON sem alterar data/prices.json)
python3 scripts/scrape_prices.py --dry-run

# Atualizar data/prices.json
python3 scripts/scrape_prices.py
```

- **DIGI, WOO e UZO** são recolhidas automaticamente e validadas antes de gravar em [`data/prices.json`](data/prices.json). Se algum site falhar ou alterar a estrutura, o script termina com erro e mantém o ficheiro anterior intacto.
- **Amigo (`oteuamigo.pt`)** utiliza proteção anti-bot (hCaptcha), pelo que a sua secção em `data/prices.json` é preservada como verificação manual (`source: "manual-verified"`). Atualize os valores e `lastVerified` em `data/prices.json` caso a Vodafone/Amigo altere os tarifários.

---

## English (EN)

A lightweight, static web calculator for Portuguese telecom consumers to check whether paying an early contract termination penalty (*fidelização*) is financially worth it compared to switching to a low-cost ISP (**DIGI**, **WOO**, **UZO**, or **Amigo**).

- **Default language:** Portuguese (`PT-PT`), with an **EN** toggle.
- **Theme:** Light and Dark mode (respects `prefers-color-scheme` and persists in `localStorage`).
- **Zero backend:** 100% static HTML/CSS/JS reading from [`data/prices.json`](data/prices.json), updated weekly via GitHub Actions.

### Features

- **Current Contract & Penalty Modes:**
  - Enter the exact exit penalty from your invoice, **or**
  - Estimate the legal maximum under **Lei n.º 16/2022** (50% in year 1 / 30% in year 2 or renewal, capped by proportional *vantagem conferida*).
- **Combinable Service Toggles:**
  - Toggle **Fixed Internet (Fibra)**, **TV**, and **Mobile (5G)** (`1` to `6` SIM cards).
  - Accounts for **combo and multi-SIM discounts** (e.g., DIGI's cheaper Unlimited mobile + DIGI TV rates when bundled with fiber, and WOO/UZO/Amigo's triple-play bundle pricing).
  - Automatically flags same-group switches (e.g., MEO → UZO, NOS → WOO, Vodafone → Amigo) during an active loyalty period.
- **Break-Even Analysis & Chart:**
  - Side-by-side comparison across all 4 low-cost operators.
  - 24-month cumulative cost SVG chart highlighting the exact break-even month.

### Running Locally

Because `app.js` fetches `./data/prices.json`, serve the directory over HTTP rather than opening `index.html` directly via `file://`:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Updating Prices (Scraper)

The scraper uses only the Python 3.12 standard library (no `pip install` needed):

```bash
# Dry run (prints JSON without modifying data/prices.json)
python3 scripts/scrape_prices.py --dry-run

# Update data/prices.json
python3 scripts/scrape_prices.py
```

- **DIGI, WOO, and UZO** are auto-scraped and validated against sanity bounds before writing [`data/prices.json`](data/prices.json). If any site changes layout or fails validation, the script exits with an error and leaves the existing `prices.json` untouched.
- **Amigo (`oteuamigo.pt`)** uses hCaptcha bot protection, so its section in `data/prices.json` is preserved as manually verified (`source: "manual-verified"`). Update its prices and `lastVerified` date directly in `data/prices.json` if Vodafone/Amigo changes tariffs.

---

### Independência e Aviso Legal / Independence & Disclaimer

Projeto independente: o autor não tem qualquer afiliação, patrocínio ou relação comercial com nenhuma das operadoras mencionadas, nem recebe qualquer compensação ou comissão por parte das mesmas. Todos os valores e cálculos apresentados são meramente indicativos e não garantidos — confirme sempre o valor exato de rescisão na sua fatura, a cobertura de fibra ótica na sua morada e as condições finais diretamente junto da operadora.

*Independent project: the creator is not affiliated with, sponsored by, or compensated by any of the brands or operators listed. All figures and calculations are estimates for informational purposes only and are not guaranteed — always verify your exact termination fee on your invoice, fiber coverage at your address, and final terms directly with the operator.*
