#!/usr/bin/env python3
"""
Weekly price scraper for Portuguese low-cost ISPs (DIGI, UZO, WOO).
Amigo (oteuamigo.pt) is protected by hCaptcha, so its section in data/prices.json
is preserved as manually verified.

Zero external dependencies (Python 3.10+ standard library only).
"""

from __future__ import annotations

import argparse
import copy
import datetime as dt
import html as htmllib
import json
import re
import sys
import urllib.request
from pathlib import Path
from typing import Any

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
TIMEOUT_SEC = 20
DEFAULT_DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "prices.json"


def fetch_html(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=TIMEOUT_SEC) as resp:
        if resp.status != 200:
            raise RuntimeError(f"HTTP {resp.status} for {url}")
        return resp.read().decode("utf-8", errors="ignore")


def strip_tags(raw_html: str) -> str:
    cleaned = re.sub(r"<script[^>]*>.*?</script>", " ", raw_html, flags=re.S | re.I)
    cleaned = re.sub(r"<style[^>]*>.*?</style>", " ", cleaned, flags=re.S | re.I)
    cleaned = re.sub(r"<[^>]+>", " ", cleaned)
    return " ".join(htmllib.unescape(cleaned).split())


def parse_euro(value: str) -> float:
    return float(value.replace(",", ".").strip())


def assert_price(name: str, price: float, low: float = 1.0, high: float = 60.0) -> float:
    if not (low <= price <= high):
        raise ValueError(f"Sanity check failed for {name}: {price} not in [{low}, {high}]")
    return round(price, 2)


# ---------------------------------------------------------------------------
# DIGI (digi.pt)
# ---------------------------------------------------------------------------
def scrape_digi() -> dict[str, Any]:
    net_text = strip_tags(fetch_html("https://www.digi.pt/net/"))
    tv_text = strip_tags(fetch_html("https://www.digi.pt/tv/"))
    mov_text = strip_tags(fetch_html("https://www.digi.pt/tarifarios-telemovel/"))

    def find_net_price(label_pattern: str) -> float:
        m = re.search(
            rf"(\d+(?:[.,]\d+)?)\s*€/mês\s*Preço final\s*(?:(?!\d+\s*€/mês).){{0,80}}{label_pattern}",
            net_text,
            re.I,
        )
        if not m:
            raise ValueError(f"DIGI Net pattern not found: {label_pattern}")
        return assert_price(f"DIGI Net {label_pattern}", parse_euro(m.group(1)))

    fibra_500 = find_net_price(r"500\s*Mbps")
    fibra_1g = find_net_price(r"1\s*Gbps")
    fibra_10g = find_net_price(r"PRO-DIGI\s*10\s*Gbps")

    # DIGI TV
    m_tv_base = re.search(r"(\d+(?:[.,]\d+)?)\s*€/mês\s*Preço final\s*(\d+(?:[.,]\d+)?)\s*€/mês\s*com Net \+ ILIMITADO\s*DIGI TV", tv_text, re.I)
    if not m_tv_base:
        raise ValueError("DIGI TV pricing pattern not found")
    tv_base = assert_price("DIGI TV base", parse_euro(m_tv_base.group(1)))
    tv_combo = assert_price("DIGI TV combo", parse_euro(m_tv_base.group(2)))

    # DIGI Mobile
    def find_mov_price(pattern: str, name: str) -> float:
        m = re.search(pattern, mov_text, re.I)
        if not m:
            raise ValueError(f"DIGI Mobile pattern not found: {name}")
        return assert_price(f"DIGI Mobile {name}", parse_euro(m.group(1)))

    mov_50 = find_mov_price(r"(\d+(?:[.,]\d+)?)\s*€/mês\s*Preço final\s*Móvel\s*50\s*GB", "50GB")
    mov_150 = find_mov_price(r"(\d+(?:[.,]\d+)?)\s*€/mês\s*Preço final\s*(?:Não disponível com Net\s*)?Móvel\s*150\s*GB", "150GB")
    mov_200 = find_mov_price(r"(\d+(?:[.,]\d+)?)\s*€/mês\s*Preço final\s*Móvel\s*200\s*GB", "200GB")

    # Unlimited tiers (1, 2, 3+ lines, standalone vs with Net)
    m_ilim = re.search(
        r"(\d+(?:[.,]\d+)?)\s*€/mês\s*Por número\s*(\d+(?:[.,]\d+)?)\s*€/mês\s*com Net.*?"
        r"2 números\s*(\d+(?:[.,]\d+)?)\s*€/mês\s*Por número\s*(\d+(?:[.,]\d+)?)\s*€/mês\s*com Net.*?"
        r"3 ou mais números\s*(\d+(?:[.,]\d+)?)\s*€/mês\s*Por número\s*(\d+(?:[.,]\d+)?)\s*€/mês\s*com Net",
        mov_text,
        re.I,
    )
    if not m_ilim:
        raise ValueError("DIGI Mobile ILIMITADO multi-SIM pattern not found")

    ilim_1_standalone = assert_price("DIGI Ilim 1", parse_euro(m_ilim.group(1)))
    ilim_1_net = assert_price("DIGI Ilim 1 w/ Net", parse_euro(m_ilim.group(2)))
    ilim_2_standalone = assert_price("DIGI Ilim 2", parse_euro(m_ilim.group(3)))
    ilim_2_net = assert_price("DIGI Ilim 2 w/ Net", parse_euro(m_ilim.group(4)))
    ilim_3_standalone = assert_price("DIGI Ilim 3+", parse_euro(m_ilim.group(5)))
    ilim_3_net = assert_price("DIGI Ilim 3+ w/ Net", parse_euro(m_ilim.group(6)))

    return {
        "name": "DIGI",
        "parentGroup": "DIGI",
        "source": "auto-scraped",
        "coverageUrl": "https://www.digi.pt/cobertura-internet",
        "loyaltyMonths": {"internet": 3, "mobile": 0},
        "internet": [
            {"id": "fibra_500", "label": "Fibra 500 Mbps", "speedMbps": 500, "monthlyPrice": fibra_500},
            {"id": "fibra_1g", "label": "Fibra 1 Gbps", "speedMbps": 1000, "monthlyPrice": fibra_1g},
            {"id": "fibra_10g", "label": "PRO-DIGI 10 Gbps", "speedMbps": 10000, "monthlyPrice": fibra_10g},
        ],
        "tv": {
            "availableStandalone": False,
            "requiresInternet": True,
            "channels": 80,
            "label": "DIGI TV (+80 canais)",
            "monthlyPriceWithNet": tv_base,
            "monthlyPriceWithNetAndUnlimitedMobile": tv_combo,
        },
        "mobile": [
            {
                "id": "50gb",
                "label": "50 GB",
                "dataGb": 50,
                "availableWithNet": True,
                "pricingByLines": {"1": mov_50, "2": mov_50, "3+": mov_50},
                "pricingWithNetByLines": {"1": mov_50, "2": mov_50, "3+": mov_50},
            },
            {
                "id": "150gb",
                "label": "150 GB",
                "dataGb": 150,
                "availableWithNet": False,
                "pricingByLines": {"1": mov_150, "2": mov_150, "3+": mov_150},
                "pricingWithNetByLines": None,
            },
            {
                "id": "200gb",
                "label": "200 GB",
                "dataGb": 200,
                "availableWithNet": True,
                "pricingByLines": {"1": mov_200, "2": mov_200, "3+": mov_200},
                "pricingWithNetByLines": {"1": mov_200, "2": mov_200, "3+": mov_200},
            },
            {
                "id": "unlimited",
                "label": "Ilimitado",
                "dataGb": None,
                "availableWithNet": True,
                "pricingByLines": {"1": ilim_1_standalone, "2": ilim_2_standalone, "3+": ilim_3_standalone},
                "pricingWithNetByLines": {"1": ilim_1_net, "2": ilim_2_net, "3+": ilim_3_net},
            },
        ],
    }


# ---------------------------------------------------------------------------
# WOO (woo.pt)
# ---------------------------------------------------------------------------
def scrape_woo() -> dict[str, Any]:
    woo_home = htmllib.unescape(fetch_html("https://www.woo.pt/"))
    cards = re.findall(
        r"\"name\":\"([^\"]+)\",\"linkApp\":\"[^\"]*\",\"linkDetalhe\":\"([^\"]+)\"",
        woo_home,
    )
    if not cards:
        raise ValueError("WOO plan cards JSON not found on homepage")

    parsed: dict[str, float] = {}
    for plan_name, detail_url in cards:
        text = strip_tags(fetch_html(detail_url))
        m = re.search(r"(\d+(?:[.,]\d+)?)\s*€\s*/?\s*mês", text, re.I)
        if not m:
            raise ValueError(f"WOO price not found on {detail_url}")
        parsed[plan_name] = assert_price(f"WOO {plan_name}", parse_euro(m.group(1)))

    required = [
        "NET-1",
        "MOVEL-100",
        "MOVEL-ILIMITADO",
        "NET-1|TV-70",
        "NET-1|MOVEL-100",
        "NET-1|MOVEL-ILIMITADO",
        "NET-1|TV-70|MOVEL-100",
        "NET-1|TV-70|MOVEL-ILIMITADO",
    ]
    for key in required:
        if key not in parsed:
            raise ValueError(f"WOO missing expected plan key: {key}")

    return {
        "name": "WOO",
        "parentGroup": "NOS",
        "source": "auto-scraped",
        "coverageUrl": "https://www.woo.pt/",
        "loyaltyMonths": {"internet": 3, "mobile": 0},
        "internet": [
            {"id": "fibra_1g", "label": "Fibra 1 Gbps", "speedMbps": 1000, "monthlyPrice": parsed["NET-1"]}
        ],
        "tv": {
            "availableStandalone": False,
            "requiresInternet": True,
            "channels": 70,
            "label": "WOO TV (+70 canais)",
            "addonPriceWithNet": round(parsed["NET-1|TV-70"] - parsed["NET-1"], 2),
        },
        "mobile": [
            {"id": "100gb", "label": "100 GB", "dataGb": 100, "monthlyPrice": parsed["MOVEL-100"]},
            {"id": "unlimited", "label": "Ilimitado", "dataGb": None, "monthlyPrice": parsed["MOVEL-ILIMITADO"]},
        ],
        "bundles": {
            "net_tv": parsed["NET-1|TV-70"],
            "net_mobile_100gb": parsed["NET-1|MOVEL-100"],
            "net_mobile_unlimited": parsed["NET-1|MOVEL-ILIMITADO"],
            "net_tv_mobile_100gb": parsed["NET-1|TV-70|MOVEL-100"],
            "net_tv_mobile_unlimited": parsed["NET-1|TV-70|MOVEL-ILIMITADO"],
        },
    }


# ---------------------------------------------------------------------------
# UZO (uzo.pt)
# ---------------------------------------------------------------------------
def scrape_uzo() -> dict[str, Any]:
    text = strip_tags(fetch_html("https://www.uzo.pt/"))

    def find_uzo(pattern: str, name: str) -> float:
        m = re.search(pattern, text, re.I)
        if not m:
            raise ValueError(f"UZO pattern not found: {name}")
        return assert_price(f"UZO {name}", parse_euro(m.group(1)))

    net_1g = find_uzo(r"€\s*(\d+(?:[.,]\d+)?)\s*/\s*mês\s*Downloads super rápidos\?.*?Net Fibra 1Gbps", "Net Fibra 1Gbps")
    net_tv = find_uzo(r"€\s*(\d+(?:[.,]\d+)?)\s*/\s*mês\s*Ver o que queres.*?TV com mais de 70 canais", "Net + TV")
    net_mov_100 = find_uzo(r"Net Fibra \+ Móvel 100GB\s*€\s*(\d+(?:[.,]\d+)?)\s*/\s*mês", "Net + Movel 100GB")
    net_tv_mov_100 = find_uzo(r"Net Fibra \+ Móvel 100GB \+ TV\s*€\s*(\d+(?:[.,]\d+)?)\s*/\s*mês", "Net + Movel 100GB + TV")
    mov_100 = find_uzo(r"100GB sem fidelização\s*€\s*(\d+(?:[.,]\d+)?)\s*/\s*mês", "Movel 100GB")
    mov_ilim = find_uzo(r"Ilimitado sem fidelização\s*€\s*(\d+(?:[.,]\d+)?)\s*/\s*mês", "Movel Ilimitado")

    diff_ilim = round(mov_ilim - mov_100, 2)

    return {
        "name": "UZO",
        "parentGroup": "MEO",
        "source": "auto-scraped",
        "coverageUrl": "https://www.uzo.pt/",
        "loyaltyMonths": {"internet": 3, "mobile": 0},
        "internet": [
            {"id": "fibra_1g", "label": "Fibra 1 Gbps", "speedMbps": 1000, "monthlyPrice": net_1g}
        ],
        "tv": {
            "availableStandalone": False,
            "requiresInternet": True,
            "channels": 70,
            "label": "UZO TV (+70 canais)",
            "addonPriceWithNet": round(net_tv - net_1g, 2),
        },
        "mobile": [
            {"id": "100gb", "label": "100 GB", "dataGb": 100, "monthlyPrice": mov_100},
            {"id": "unlimited", "label": "Ilimitado", "dataGb": None, "monthlyPrice": mov_ilim},
        ],
        "bundles": {
            "net_tv": net_tv,
            "net_mobile_100gb": net_mov_100,
            "net_mobile_unlimited": round(net_mov_100 + diff_ilim, 2),
            "net_tv_mobile_100gb": net_tv_mov_100,
            "net_tv_mobile_unlimited": round(net_tv_mov_100 + diff_ilim, 2),
        },
    }


def default_amigo_baseline(today_iso: str) -> dict[str, Any]:
    return {
        "name": "Amigo",
        "parentGroup": "Vodafone",
        "source": "manual-verified",
        "lastVerified": today_iso,
        "note": "oteuamigo.pt uses hCaptcha bot protection; verify manually on oteuamigo.pt",
        "coverageUrl": "https://www.oteuamigo.pt/",
        "loyaltyMonths": {"internet": 3, "mobile": 0},
        "internet": [
            {"id": "fibra_1g", "label": "Fibra 1 Gbps", "speedMbps": 1000, "monthlyPrice": 15.0}
        ],
        "tv": {
            "availableStandalone": False,
            "requiresInternet": True,
            "channels": 70,
            "label": "Amigo TV (+70 canais)",
            "addonPriceWithNet": 7.0,
        },
        "mobile": [
            {"id": "100gb", "label": "100 GB", "dataGb": 100, "monthlyPrice": 5.0},
            {"id": "unlimited", "label": "Ilimitado", "dataGb": None, "monthlyPrice": 7.0},
        ],
        "bundles": {
            "net_tv": 22.0,
            "net_mobile_100gb": 20.0,
            "net_mobile_unlimited": 22.0,
            "net_tv_mobile_100gb": 25.0,
            "net_tv_mobile_unlimited": 27.0,
        },
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Scrape PT low-cost ISP prices into data/prices.json")
    parser.add_argument("--output", type=Path, default=DEFAULT_DATA_PATH)
    parser.add_argument("--dry-run", action="store_true", help="Validate and print without writing file")
    args = parser.parse_args()

    now_utc = dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    today_date = dt.date.today().isoformat()

    existing: dict[str, Any] = {}
    if args.output.exists():
        existing = json.loads(args.output.read_text(encoding="utf-8"))

    existing_ops = existing.get("operators", {})
    amigo_block = copy.deepcopy(existing_ops.get("amigo")) or default_amigo_baseline(today_date)

    scrapers = {
        "digi": scrape_digi,
        "woo": scrape_woo,
        "uzo": scrape_uzo,
    }

    new_ops: dict[str, Any] = {}
    errors: list[str] = []

    for key, fn in scrapers.items():
        try:
            op_data = fn()
            prev_op = copy.deepcopy(existing_ops.get(key, {}))
            prev_clean = {k: v for k, v in prev_op.items() if k not in ("lastChecked", "lastChanged")}
            curr_clean = {k: v for k, v in op_data.items() if k not in ("lastChecked", "lastChanged")}

            op_data["lastChecked"] = now_utc
            if prev_clean != curr_clean:
                op_data["lastChanged"] = now_utc
            else:
                op_data["lastChanged"] = prev_op.get("lastChanged", now_utc)

            new_ops[key] = op_data
            print(f"[OK] {key.upper()} scraped successfully.")
        except Exception as exc:
            errors.append(f"{key.upper()}: {exc}")
            print(f"[ERROR] {key.upper()} failed: {exc}", file=sys.stderr)
            if key in existing_ops:
                new_ops[key] = existing_ops[key]

    new_ops["amigo"] = amigo_block

    if errors:
        print(f"\nAborting file write due to {len(errors)} scraper error(s); existing data preserved.", file=sys.stderr)
        return 1

    prev_comparable = {
        k: {ik: iv for ik, iv in v.items() if ik not in ("lastChecked",)}
        for k, v in existing_ops.items()
    }
    curr_comparable = {
        k: {ik: iv for ik, iv in v.items() if ik not in ("lastChecked",)}
        for k, v in new_ops.items()
    }

    last_changed = (
        now_utc
        if prev_comparable != curr_comparable
        else existing.get("lastChanged", now_utc)
    )

    payload = {
        "schemaVersion": 1,
        "currency": "EUR",
        "lastChecked": now_utc,
        "lastChanged": last_changed,
        "operators": new_ops,
    }

    if args.dry_run:
        print("\n--- DRY RUN OUTPUT ---")
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        return 0

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nWrote {args.output} (lastChecked={now_utc})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
