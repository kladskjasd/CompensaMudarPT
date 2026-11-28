const I18N = {
  pt: {
    brandName: "Compensa Mudar?",
    brandSub: "Simulador Telecom PT",
    heroTitle: "Vale a pena rescindir o contrato e mudar para uma low-cost?",
    heroLead:
      "Introduza o valor da sua fatura atual, os meses de fidelização restantes e compare o custo real de sair agora versus esperar pelo fim do contrato.",
    step1Title: "O seu contrato atual",
    currentIspLabel: "Operadora atual",
    otherIsp: "Outra",
    currentMonthlyLabel: "Mensalidade atual (€/mês)",
    remainingMonthsLabel: "Meses de fidelização restantes",
    penaltyModeLabel: "Penalização por saída antecipada",
    penaltyExactBtn: "Tenho o valor da fatura",
    penaltyEstimateBtn: "Estimar pela Lei (ANACOM)",
    exactPenaltyLabel: "Valor da penalização na fatura (€)",
    exactPenaltyHint:
      "Consulte a 2.ª ou 3.ª página da sua fatura ou a app da operadora (ex.: MyMEO, MyNOS, MyVodafone).",
    contractPhaseLabel: "Fase do contrato (Lei n.º 16/2022)",
    phaseYear1: "1.º ano de fidelização inicial (teto: 50%)",
    phaseYear2: "2.º ano de fidelização inicial (teto: 30%)",
    phaseRenewal: "Refidelização sem alteração de instalação (teto: 30%)",
    advantageLabel: "Vantagem conferida total (€, opcional)",
    totalLoyaltyLabel: "Fidelização total do contrato",
    estimatedMaxLabel: "Penalização máxima estimada:",
    estimateHint:
      "A lei limita os encargos ao menor valor entre a percentagem das mensalidades vincendas (50% ou 30%) e a vantagem conferida proporcional.",
    step2Title: "Serviços que pretende contratar",
    serviceInternet: "Internet Fixa (Fibra)",
    serviceInternetDesc: "Router incluído, 3 meses de fidelização",
    serviceTv: "Televisão",
    serviceTvDesc: "+70 a +80 canais (App TV / Box Android)",
    serviceMobile: "Telemóvel (5G)",
    serviceMobileDesc: "Sem fidelização, chamadas/SMS incluídos",
    tvRequiresNetNote:
      "Nota: Nas operadoras low-cost (DIGI, WOO, UZO, Amigo), o serviço de TV requer Internet Fixa. A Fibra foi incluída automaticamente.",
    noServiceNote: "Selecione pelo menos um serviço para calcular a comparação.",
    digiSpeedLabel: "Velocidade Fibra na DIGI (WOO/UZO/Amigo: sempre 1 Gbps)",
    mobileTierLabel: "Dados móveis por cartão",
    tierStandard: "Base (DIGI 50GB · WOO/UZO/Amigo 100GB)",
    tierHigh: "Elevado (DIGI 200GB · Outras Ilimitado)",
    tierUnlimited: "Dados Ilimitados (todas)",
    mobileLinesLabel: "N.º de cartões móveis",
    verdictKicker: "Análise para",
    kpiStay: "Ficar até ao fim",
    kpiSwitch: "Mudar agora (+ penalização)",
    kpiNet: "Saldo até ao fim do contrato",
    chartTitle: "Custo acumulado: Ficar vs. Mudar agora (24 meses)",
    legendStay: "Contrato atual",
    legendSwitch: "Nova operadora + penalização",
    compareTitle: "Comparação entre as 4 low-cost",
    compareSubtitle: "Clique numa operadora para ver o detalhe do cálculo e o gráfico de retorno.",
    notesTitle: "Pontos a ter em conta antes de mudar",
    note1:
      "<strong>Rescisão sem penalização (Lei n.º 16/2022):</strong> Pode sair com 0€ de encargos em caso de alteração contratual desfavorável, mudança de morada sem cobertura equivalente, desemprego involuntário ou incapacidade superior a 60 dias (perda de rendimento ≥ 20%).",
    note2:
      "<strong>Cobertura de Fibra:</strong> Confirme sempre a disponibilidade de fibra ótica na sua morada antes de pedir o cancelamento do serviço atual.",
    note3:
      "<strong>Serviço de TV:</strong> As ofertas low-cost incluem ~70–80 canais via app/box Android, sem canais premium ou box tradicional com gravações avançadas.",
    footerDisclaimer:
      "Projeto independente, sem afiliação ou compensação por parte de nenhuma operadora. Os valores apresentados são indicativos e não garantidos — confirme sempre o valor exato na sua fatura e no site da operadora.",
    monthsUnit: (n) => (n === 1 ? "1 mês" : `${n} meses`),
    freshnessLabel: (d) => `Preços verificados: ${d}`,
    footerMeta: (autoDate, amigoDate) =>
      `DIGI, WOO e UZO verificados automaticamente em ${autoDate} · Amigo verificado manualmente em ${amigoDate}.`,
    badgeGood: "Compensa mudar já",
    badgeMedium: "Compensa a prazo",
    badgeWait: "Não compensa agora",
    badgeNoLoyalty: "Sem fidelização!",
    bestChoice: "Mais barata",
    autoTag: "Auto",
    manualTag: "Manual",
    coverageLink: "Ver cobertura",
    sameGroupWarning: (curr, target) =>
      `Atenção: A ${target} pertence ao mesmo grupo da ${curr}. A mudança interna durante o período de fidelização pode ter regras específicas ou manter encargos.`,
    nowoDigiTag: "0€ penalização (NOWO→DIGI)",
    nowoDigiNotice:
      "A NOWO integra o grupo DIGI: clientes NOWO que migrem para a DIGI não pagam penalização de fidelização (0€). Para outras operadoras (WOO, UZO, Amigo), a penalização contratual mantém-se.",
    summaryGood: (op, net, beMonth, rem) =>
      `Mesmo pagando a penalização, poupa ${net} até ao fim dos ${rem} meses atuais. Recupera o custo de saída ao fim de ${beMonth}.`,
    summaryNoLoyalty: (op, monthlySave) =>
      `Como não tem fidelização restante (0€ de penalização), poupa ${monthlySave}/mês desde o primeiro dia ao mudar para a ${op}.`,
    summaryMedium: (op, lossNow, beMonth, rem) =>
      `Nos ${rem} meses restantes ainda fica ${lossNow} acima do contrato atual, mas atinge o ponto de equilíbrio ao mês ${beMonth} e poupa daí em diante.`,
    summaryWait: (op, curr, next) =>
      `Com a seleção atual, a ${op} (${next}/mês) não gera poupança face à sua mensalidade atual (${curr}/mês).`,
    summaryWaitPenalty: (op, loss) =>
      `A penalização é elevada face aos meses restantes — esperar pelo fim do contrato poupa ${loss} a curto prazo.`,
    kpiStaySub: (m, rem) => `${m}/mês × ${rem} meses`,
    kpiSwitchSub: (p, m, rem) => `${p} penalização + ${m}/mês × ${rem}m`,
    breakevenSub: (m) => `Retorno ao mês ${m}`,
    breakevenImmediate: "Retorno imediato",
    breakevenNever: "Sem retorno mensal",
    netSaveLabel: (v) => `Poupa ${v}`,
    netLossLabel: (v) => `Custa +${v}`,
    noServicesHeadline: "Selecione pelo menos um serviço",
    noServicesSummary: "Ative Internet Fixa, TV ou Telemóvel à esquerda para comparar as 4 operadoras.",
  },
  en: {
    brandName: "Compensa Mudar?",
    brandSub: "Portugal Telecom Calculator",
    heroTitle: "Is it worth breaking your contract to switch to a low-cost ISP?",
    heroLead:
      "Enter your current monthly bill, remaining contract months, and see whether paying the exit penalty pays off compared to waiting out your loyalty period.",
    step1Title: "Your current contract",
    currentIspLabel: "Current ISP",
    otherIsp: "Other",
    currentMonthlyLabel: "Current monthly bill (€/mo)",
    remainingMonthsLabel: "Remaining contract months",
    penaltyModeLabel: "Early termination penalty",
    penaltyExactBtn: "I have the invoice amount",
    penaltyEstimateBtn: "Estimate by Law (ANACOM)",
    exactPenaltyLabel: "Exit penalty on your invoice (€)",
    exactPenaltyHint:
      "Check page 2–3 of your latest bill or your ISP app (MyMEO, MyNOS, MyVodafone).",
    contractPhaseLabel: "Contract phase (Law no. 16/2022)",
    phaseYear1: "1st year of initial contract (cap: 50%)",
    phaseYear2: "2nd year of initial contract (cap: 30%)",
    phaseRenewal: "Renewal without installation change (cap: 30%)",
    advantageLabel: "Total granted benefit (€, optional)",
    totalLoyaltyLabel: "Total contract loyalty",
    estimatedMaxLabel: "Estimated legal maximum:",
    estimateHint:
      "Portuguese law caps the penalty at the lower of 50%/30% of remaining monthly fees or the proportional granted benefit.",
    step2Title: "Services you want",
    serviceInternet: "Fixed Internet (Fiber)",
    serviceInternetDesc: "Router included, 3-month loyalty",
    serviceTv: "Television",
    serviceTvDesc: "70–80+ channels (TV App / Android Box)",
    serviceMobile: "Mobile (5G)",
    serviceMobileDesc: "No loyalty lock-in, calls/SMS included",
    tvRequiresNetNote:
      "Note: On Portuguese low-cost ISPs (DIGI, WOO, UZO, Amigo), TV requires Fixed Internet. Fiber was enabled automatically.",
    noServiceNote: "Select at least one service to run the comparison.",
    digiSpeedLabel: "DIGI Fiber speed (WOO/UZO/Amigo: always 1 Gbps)",
    mobileTierLabel: "Mobile data per SIM",
    tierStandard: "Base (DIGI 50GB · WOO/UZO/Amigo 100GB)",
    tierHigh: "High (DIGI 200GB · Others Unlimited)",
    tierUnlimited: "Unlimited Data (all)",
    mobileLinesLabel: "Number of mobile SIMs",
    verdictKicker: "Analysis for",
    kpiStay: "Stay until contract ends",
    kpiSwitch: "Switch now (+ penalty)",
    kpiNet: "Net balance until contract end",
    chartTitle: "Cumulative cost: Stay vs. Switch now (24 months)",
    legendStay: "Current contract",
    legendSwitch: "New ISP + exit penalty",
    compareTitle: "Compare all 4 low-cost ISPs",
    compareSubtitle: "Click any operator to inspect its breakdown and break-even timeline.",
    notesTitle: "Things to keep in mind before switching",
    note1:
      "<strong>Penalty-free exit (Law no. 16/2022):</strong> You may exit with €0 penalty on unilateral contract changes, moving to an address without equivalent coverage, involuntary unemployment, or long-term illness (>60 days with ≥20% income loss).",
    note2:
      "<strong>Fiber coverage:</strong> Always verify fiber availability at your address before canceling your current ISP.",
    note3:
      "<strong>TV service:</strong> Low-cost TV includes ~70–80 channels via app/Android box, without premium sports or traditional PVR boxes.",
    footerDisclaimer:
      "Independent project with no affiliation or compensation from any operator. All figures shown are estimates and not guaranteed — always confirm the exact fee on your invoice and on the operator's website.",
    monthsUnit: (n) => (n === 1 ? "1 month" : `${n} months`),
    freshnessLabel: (d) => `Prices checked: ${d}`,
    footerMeta: (autoDate, amigoDate) =>
      `DIGI, WOO & UZO auto-checked on ${autoDate} · Amigo manually verified on ${amigoDate}.`,
    badgeGood: "Worth switching now",
    badgeMedium: "Pays off later",
    badgeWait: "Wait it out",
    badgeNoLoyalty: "No lock-in!",
    bestChoice: "Cheapest",
    autoTag: "Auto",
    manualTag: "Manual",
    coverageLink: "Check coverage",
    sameGroupWarning: (curr, target) =>
      `Heads up: ${target} belongs to the same parent group as ${curr}. Switching internally during a loyalty period may still incur fees or special rules.`,
    nowoDigiTag: "€0 penalty (NOWO→DIGI)",
    nowoDigiNotice:
      "NOWO is part of the DIGI group: NOWO customers migrating to DIGI pay €0 early termination penalty. Switching to other operators (WOO, UZO, Amigo) still incurs your contract penalty.",
    summaryGood: (op, net, beMonth, rem) =>
      `Even after paying the exit penalty, you save ${net} before your remaining ${rem} months end. Break-even happens at month ${beMonth}.`,
    summaryNoLoyalty: (op, monthlySave) =>
      `With 0 months left (€0 penalty), switching to ${op} saves you ${monthlySave}/month from day one.`,
    summaryMedium: (op, lossNow, beMonth, rem) =>
      `Over the remaining ${rem} months you are still ${lossNow} behind, but you break even at month ${beMonth} and save from then on.`,
    summaryWait: (op, curr, next) =>
      `With your current selection, ${op} (${next}/mo) is not cheaper than your current bill (${curr}/mo).`,
    summaryWaitPenalty: (op, loss) =>
      `The exit penalty outweighs the remaining months — waiting until the contract ends saves ${loss} short-term.`,
    kpiStaySub: (m, rem) => `${m}/mo × ${rem} months`,
    kpiSwitchSub: (p, m, rem) => `${p} penalty + ${m}/mo × ${rem}m`,
    breakevenSub: (m) => `Break-even at month ${m}`,
    breakevenImmediate: "Immediate payback",
    breakevenNever: "No monthly savings",
    netSaveLabel: (v) => `Save ${v}`,
    netLossLabel: (v) => `Costs +${v}`,
    noServicesHeadline: "Select at least one service",
    noServicesSummary: "Toggle Fixed Internet, TV, or Mobile on the left to compare all 4 ISPs.",
  },
};

const state = {
  lang: "pt",
  pricesData: null,
  selectedOpKey: null,
  penaltyMode: "exact", // "exact" | "estimate"
  mobileLines: 1,
};

const $ = (id) => document.getElementById(id);

function formatEur(val) {
  const locale = state.lang === "pt" ? "pt-PT" : "en-GB";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
}

function formatDateShort(isoStr) {
  if (!isoStr) return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  return d.toLocaleDateString(state.lang === "pt" ? "pt-PT" : "en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function applyTranslations() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang === "pt" ? "pt-PT" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (typeof t[key] === "string") {
      if (el.tagName === "LI") {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  $("lang-pt").classList.toggle("active", state.lang === "pt");
  $("lang-en").classList.toggle("active", state.lang === "en");

  if (state.pricesData) {
    const autoDate = formatDateShort(state.pricesData.lastChecked);
    const amigoDate = formatDateShort(state.pricesData.operators?.amigo?.lastVerified);
    $("freshness-text").textContent = t.freshnessLabel(autoDate);
    $("footer-meta").textContent = t.footerMeta(autoDate, amigoDate);
  }
}

function getEffectivePenalty() {
  const remaining = Number($("remaining-months").value) || 0;
  if (remaining === 0) return 0;

  if (state.penaltyMode === "exact") {
    return Math.max(0, Number($("exact-penalty").value) || 0);
  }

  const currentMonthly = Math.max(0, Number($("current-monthly").value) || 0);
  const phase = $("contract-phase").value;
  const pct = phase === "year1" ? 0.5 : 0.3;
  const pctCap = currentMonthly * remaining * pct;

  const advTotal = Number($("advantage-total").value);
  const totalMonths = Math.max(1, Number($("total-loyalty-months").value) || 24);
  if (advTotal > 0) {
    const advProp = (advTotal / totalMonths) * remaining;
    return Math.min(pctCap, advProp);
  }
  return pctCap;
}

function computeOperatorOffer(opKey, opData, config) {
  const { hasNet, hasTv, hasMobile, digiSpeed, mobileTier, mobileLines } = config;
  if (!hasNet && !hasTv && !hasMobile) return null;

  const parts = [];
  let monthly = 0;

  if (opKey === "digi") {
    if (hasNet) {
      const netPlan = opData.internet.find((p) => p.id === digiSpeed) || opData.internet[1];
      monthly += netPlan.monthlyPrice;
      parts.push(netPlan.label);
    }

    let isUnlimitedWithNet = false;
    if (hasMobile) {
      const tierId =
        mobileTier === "standard" ? "50gb" : mobileTier === "high" ? "200gb" : "unlimited";
      const mobPlan = opData.mobile.find((m) => m.id === tierId);
      const lineBucket = mobileLines === 1 ? "1" : mobileLines === 2 ? "2" : "3+";
      const priceMap = hasNet && mobPlan.pricingWithNetByLines ? mobPlan.pricingWithNetByLines : mobPlan.pricingByLines;
      const perLine = priceMap[lineBucket];
      monthly += perLine * mobileLines;
      isUnlimitedWithNet = hasNet && tierId === "unlimited";
      parts.push(`${mobileLines}× ${mobPlan.label}`);
    }

    if (hasTv) {
      const tvPrice = isUnlimitedWithNet
        ? opData.tv.monthlyPriceWithNetAndUnlimitedMobile
        : opData.tv.monthlyPriceWithNet;
      monthly += tvPrice;
      parts.push(opData.tv.label);
    }
  } else {
    // WOO, UZO, Amigo share the same bundle pricing structure
    const mappedMobileTier = mobileTier === "standard" ? "100gb" : "unlimited";
    const mobObj = opData.mobile.find((m) => m.id === mappedMobileTier);

    if (hasNet && hasTv && hasMobile) {
      const bundleKey = mappedMobileTier === "100gb" ? "net_tv_mobile_100gb" : "net_tv_mobile_unlimited";
      monthly = opData.bundles[bundleKey] + Math.max(0, mobileLines - 1) * mobObj.monthlyPrice;
      parts.push("Fibra 1 Gbps", opData.tv.label, `${mobileLines}× ${mobObj.label}`);
    } else if (hasNet && hasTv) {
      monthly = opData.bundles.net_tv;
      parts.push("Fibra 1 Gbps", opData.tv.label);
    } else if (hasNet && hasMobile) {
      const bundleKey = mappedMobileTier === "100gb" ? "net_mobile_100gb" : "net_mobile_unlimited";
      monthly = opData.bundles[bundleKey] + Math.max(0, mobileLines - 1) * mobObj.monthlyPrice;
      parts.push("Fibra 1 Gbps", `${mobileLines}× ${mobObj.label}`);
    } else if (hasNet) {
      monthly = opData.internet[0].monthlyPrice;
      parts.push(opData.internet[0].label);
    } else if (hasMobile) {
      monthly = mobObj.monthlyPrice * mobileLines;
      parts.push(`${mobileLines}× ${mobObj.label}`);
    }
  }

  return {
    key: opKey,
    opData,
    monthly: Math.round(monthly * 100) / 100,
    description: parts.join(" + "),
  };
}

function renderChart(currentMonthly, newMonthly, penalty, remainingMonths) {
  const container = $("chart-container");
  const months = 24;
  const w = 560;
  const h = 210;
  const pad = { top: 16, right: 18, bottom: 28, left: 52 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const stayPts = [];
  const switchPts = [];
  let maxY = 100;

  for (let m = 0; m <= months; m++) {
    const yStay = currentMonthly * m;
    const ySwitch = penalty + newMonthly * m;
    stayPts.push({ m, y: yStay });
    switchPts.push({ m, y: ySwitch });
    maxY = Math.max(maxY, yStay, ySwitch);
  }

  const xScale = (m) => pad.left + (m / months) * plotW;
  const yScale = (y) => pad.top + plotH - (y / maxY) * plotH;

  const toPath = (pts) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(p.m).toFixed(1)} ${yScale(p.y).toFixed(1)}`).join(" ");

  const remX = xScale(Math.min(months, remainingMonths)).toFixed(1);
  const diffPerMonth = currentMonthly - newMonthly;
  const breakEvenM = diffPerMonth > 0 ? penalty / diffPerMonth : null;

  let breakEvenSvg = "";
  if (breakEvenM !== null && breakEvenM >= 0 && breakEvenM <= months) {
    const bx = xScale(breakEvenM).toFixed(1);
    const by = yScale(currentMonthly * breakEvenM).toFixed(1);
    breakEvenSvg = `
      <circle cx="${bx}" cy="${by}" r="5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2" />
      <text x="${bx}" y="${Math.max(12, Number(by) - 10)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">
        ${breakEvenM.toFixed(1)}m
      </text>
    `;
  }

  const yTicks = [0, 0.5, 1].map((frac) => {
    const val = Math.round(maxY * frac);
    const y = yScale(val).toFixed(1);
    return `
      <line x1="${pad.left}" y1="${y}" x2="${w - pad.right}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3" />
      <text x="${pad.left - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="10" fill="var(--ink-muted)" font-family="JetBrains Mono, monospace">€${val}</text>
    `;
  });

  const xTicks = [0, 6, 12, 18, 24].map((m) => {
    const x = xScale(m).toFixed(1);
    return `<text x="${x}" y="${h - 8}" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="JetBrains Mono, monospace">${m}m</text>`;
  });

  container.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Cumulative cost chart">
      ${yTicks.join("")}
      ${xTicks.join("")}
      ${
        remainingMonths > 0
          ? `<line x1="${remX}" y1="${pad.top}" x2="${remX}" y2="${pad.top + plotH}" stroke="var(--border-strong)" stroke-dasharray="4 3" />`
          : ""
      }
      <path d="${toPath(stayPts)}" fill="none" stroke="#9ca3af" stroke-width="2.5" />
      <path d="${toPath(switchPts)}" fill="none" stroke="var(--accent)" stroke-width="3" />
      ${breakEvenSvg}
    </svg>
  `;
}

function updateUI() {
  if (!state.pricesData) return;

  const t = I18N[state.lang];
  const currentIsp = $("current-isp").value;
  const currentMonthly = Math.max(1, Number($("current-monthly").value) || 0);
  const remainingMonths = Number($("remaining-months").value) || 0;

  $("remaining-months-display").textContent = t.monthsUnit(remainingMonths);
  $("mobile-lines-display").textContent = String(state.mobileLines);

  const penalty = getEffectivePenalty();
  $("estimated-penalty-value").textContent = formatEur(penalty);

  const hasNet = $("toggle-internet").checked;
  const hasTv = $("toggle-tv").checked;
  const hasMobile = $("toggle-mobile").checked;

  $("internet-speed-group").classList.toggle("hidden", !hasNet);
  $("mobile-options-group").classList.toggle("hidden", !hasMobile);
  $("no-service-notice").classList.toggle("hidden", hasNet || hasTv || hasMobile);

  const config = {
    hasNet,
    hasTv,
    hasMobile,
    digiSpeed: $("digi-speed").value,
    mobileTier: $("mobile-tier").value,
    mobileLines: state.mobileLines,
  };

  const opKeys = ["digi", "woo", "uzo", "amigo"];
  const offers = opKeys
    .map((k) => computeOperatorOffer(k, state.pricesData.operators[k], config))
    .filter(Boolean);

  if (offers.length === 0) {
    $("verdict-headline").textContent = t.noServicesHeadline;
    $("verdict-summary").textContent = t.noServicesSummary;
    $("verdict-badge").textContent = "—";
    $("verdict-badge").className = "verdict-badge";
    $("kpi-stay-total").textContent = "—";
    $("kpi-switch-total").textContent = "—";
    $("kpi-net-savings").textContent = "—";
    $("operator-list").innerHTML = "";
    $("chart-container").innerHTML = "";
    return;
  }

  offers.sort((a, b) => a.monthly - b.monthly);
  const cheapest = offers[0];

  if (!state.selectedOpKey || !offers.some((o) => o.key === state.selectedOpKey)) {
    state.selectedOpKey = cheapest.key;
  }

  const active = offers.find((o) => o.key === state.selectedOpKey) || cheapest;

  const penaltyForOp = (opKey) => (currentIsp === "NOWO" && opKey === "digi" ? 0 : penalty);
  const activePenalty = penaltyForOp(active.key);

  const stayTotal = currentMonthly * remainingMonths;
  const switchTotal = activePenalty + active.monthly * remainingMonths;
  const netSavings = stayTotal - switchTotal;
  const monthlyDiff = currentMonthly - active.monthly;
  const breakEvenMonths = monthlyDiff > 0 ? activePenalty / monthlyDiff : null;

  // Verdict card
  $("verdict-kicker").textContent = `${t.verdictKicker} ${active.opData.name}`;
  $("verdict-headline").textContent = `${active.opData.name} · ${formatEur(active.monthly)}/${state.lang === "pt" ? "mês" : "mo"}`;

  const badge = $("verdict-badge");
  if ((remainingMonths === 0 || activePenalty === 0) && monthlyDiff > 0) {
    badge.textContent = activePenalty === 0 && remainingMonths > 0 ? t.nowoDigiTag : t.badgeNoLoyalty;
    badge.className = "verdict-badge is-good";
    $("verdict-summary").textContent = t.summaryNoLoyalty(active.opData.name, formatEur(monthlyDiff));
  } else if (monthlyDiff <= 0) {
    badge.textContent = t.badgeWait;
    badge.className = "verdict-badge is-wait";
    $("verdict-summary").textContent = t.summaryWait(
      active.opData.name,
      formatEur(currentMonthly),
      formatEur(active.monthly)
    );
  } else if (netSavings > 0) {
    badge.textContent = t.badgeGood;
    badge.className = "verdict-badge is-good";
    $("verdict-summary").textContent = t.summaryGood(
      active.opData.name,
      formatEur(netSavings),
      t.monthsUnit(Math.ceil(breakEvenMonths)),
      remainingMonths
    );
  } else if (breakEvenMonths !== null && breakEvenMonths <= 24) {
    badge.textContent = t.badgeMedium;
    badge.className = "verdict-badge is-medium";
    $("verdict-summary").textContent = t.summaryMedium(
      active.opData.name,
      formatEur(Math.abs(netSavings)),
      Math.ceil(breakEvenMonths),
      remainingMonths
    );
  } else {
    badge.textContent = t.badgeWait;
    badge.className = "verdict-badge is-wait";
    $("verdict-summary").textContent = t.summaryWaitPenalty(
      active.opData.name,
      formatEur(Math.abs(netSavings))
    );
  }

  $("kpi-stay-total").textContent = formatEur(stayTotal);
  $("kpi-stay-sub").textContent = t.kpiStaySub(formatEur(currentMonthly), remainingMonths);

  $("kpi-switch-total").textContent = formatEur(switchTotal);
  $("kpi-switch-sub").textContent = t.kpiSwitchSub(
    formatEur(activePenalty),
    formatEur(active.monthly),
    remainingMonths
  );

  $("kpi-net-savings").textContent =
    netSavings >= 0 ? `+${formatEur(netSavings)}` : formatEur(netSavings);
  $("kpi-breakeven").textContent =
    breakEvenMonths === null
      ? t.breakevenNever
      : breakEvenMonths <= 0
      ? t.breakevenImmediate
      : t.breakevenSub(breakEvenMonths.toFixed(1));

  renderChart(currentMonthly, active.monthly, activePenalty, remainingMonths);

  // Operator comparison list
  const listEl = $("operator-list");
  listEl.innerHTML = "";
  offers.forEach((offer) => {
    const opPenalty = penaltyForOp(offer.key);
    const opNet = stayTotal - (opPenalty + offer.monthly * remainingMonths);
    const isBest = offer.monthly === cheapest.monthly;
    const isSelected = offer.key === active.key;
    const isAuto = offer.opData.source === "auto-scraped";
    const isNowoDigi = currentIsp === "NOWO" && offer.key === "digi" && remainingMonths > 0;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `op-row${isSelected ? " selected" : ""}`;
    btn.innerHTML = `
      <div>
        <div class="op-title-line">
          <span class="op-name">${offer.opData.name}</span>
          ${isBest ? `<span class="op-tag best">${t.bestChoice}</span>` : ""}
          ${isNowoDigi ? `<span class="op-tag best">${t.nowoDigiTag}</span>` : ""}
          <span class="op-tag">${isAuto ? t.autoTag : t.manualTag}</span>
        </div>
        <div class="op-desc">${offer.description}</div>
        <div class="op-meta-links">
          <span>${offer.opData.loyaltyMonths.internet > 0 && hasNet ? `Fidelização: ${offer.opData.loyaltyMonths.internet}m` : "Sem fidelização"}</span>
          <a href="${offer.opData.coverageUrl}" target="_blank" rel="noopener noreferrer">${t.coverageLink} ↗</a>
        </div>
      </div>
      <div class="op-price-col">
        <span class="op-monthly mono-value">${formatEur(offer.monthly)}</span>
        <span class="op-net-line ${opNet >= 0 ? "positive" : "negative"}">
          ${opNet >= 0 ? t.netSaveLabel(formatEur(opNet)) : t.netLossLabel(formatEur(Math.abs(opNet)))}
        </span>
      </div>
    `;
    btn.addEventListener("click", (e) => {
      if (e.target.tagName === "A") return;
      state.selectedOpKey = offer.key;
      updateUI();
    });
    listEl.appendChild(btn);
  });

  // Same parent group / NOWO->DIGI notice
  const sameGroup =
    remainingMonths > 0 &&
    active.opData.parentGroup &&
    active.opData.parentGroup.toLowerCase() === currentIsp.toLowerCase();
  const warnEl = $("same-group-warning");
  if (currentIsp === "NOWO" && remainingMonths > 0) {
    warnEl.textContent = t.nowoDigiNotice;
    warnEl.classList.remove("hidden");
  } else if (sameGroup) {
    warnEl.textContent = t.sameGroupWarning(currentIsp, active.opData.name);
    warnEl.classList.remove("hidden");
  } else {
    warnEl.classList.add("hidden");
  }
}

function bindEvents() {
  $("lang-pt").addEventListener("click", () => {
    state.lang = "pt";
    applyTranslations();
    updateUI();
  });
  $("lang-en").addEventListener("click", () => {
    state.lang = "en";
    applyTranslations();
    updateUI();
  });

  $("mode-exact-btn").addEventListener("click", () => {
    state.penaltyMode = "exact";
    $("mode-exact-btn").classList.add("active");
    $("mode-estimate-btn").classList.remove("active");
    $("exact-penalty-panel").classList.remove("hidden");
    $("estimate-penalty-panel").classList.add("hidden");
    updateUI();
  });

  $("mode-estimate-btn").addEventListener("click", () => {
    state.penaltyMode = "estimate";
    $("mode-estimate-btn").classList.add("active");
    $("mode-exact-btn").classList.remove("active");
    $("estimate-penalty-panel").classList.remove("hidden");
    $("exact-penalty-panel").classList.add("hidden");
    updateUI();
  });

  $("toggle-tv").addEventListener("change", (e) => {
    if (e.target.checked && !$("toggle-internet").checked) {
      $("toggle-internet").checked = true;
      $("tv-requires-net-notice").classList.remove("hidden");
    } else if (!e.target.checked) {
      $("tv-requires-net-notice").classList.add("hidden");
    }
    updateUI();
  });

  $("toggle-internet").addEventListener("change", (e) => {
    if (!e.target.checked && $("toggle-tv").checked) {
      $("toggle-tv").checked = false;
    }
    $("tv-requires-net-notice").classList.add("hidden");
    updateUI();
  });

  $("lines-dec").addEventListener("click", () => {
    state.mobileLines = Math.max(1, state.mobileLines - 1);
    updateUI();
  });
  $("lines-inc").addEventListener("click", () => {
    state.mobileLines = Math.min(6, state.mobileLines + 1);
    updateUI();
  });

  [
    "current-isp",
    "current-monthly",
    "remaining-months",
    "exact-penalty",
    "contract-phase",
    "advantage-total",
    "total-loyalty-months",
    "toggle-mobile",
    "digi-speed",
    "mobile-tier",
  ].forEach((id) => {
    $(id).addEventListener("input", updateUI);
    $(id).addEventListener("change", updateUI);
  });

  $("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = $("theme-icon");
  if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
}

function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }
}

async function init() {
  initTheme();
  bindEvents();
  applyTranslations();
  try {
    const res = await fetch("./data/prices.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.pricesData = await res.json();
    applyTranslations();
    updateUI();
  } catch (err) {
    console.error("Failed to load prices.json:", err);
    $("freshness-text").textContent = "Erro ao carregar preços";
  }
}

init();
