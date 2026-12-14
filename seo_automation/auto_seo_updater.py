#!/usr/bin/env python3
"""
WaterDro Chicago — Weekly Autonomous Gemini SEO Agent
Runs every Monday via GitHub Actions on GEMINI_API_KEY:
1. Checks live 7-day Chicago weather via Open-Meteo API.
2. Uses Google Gemini AI to write a weather-matched Chicago plumbing guide
   (strictly ZERO email addresses, ZERO forms, ZERO prices or dollar signs).
3. Updates index.html (AUTO_SEO_ARTICLE_START..END block) and sitemap.xml dates.
"""

from __future__ import annotations

import datetime as dt
import html
import json
import os
import re
import sys
from pathlib import Path
from typing import Any, Dict

import requests

CHICAGO_LAT = 41.8781
CHICAGO_LON = -87.6298
DISPATCH_PHONE = "+1 (877) 346-0820"
DISPATCH_TEL = "tel:+18773460820"

START_MARKER = "<!-- AUTO_SEO_ARTICLE_START -->"
END_MARKER = "<!-- AUTO_SEO_ARTICLE_END -->"


def resolve_repo_root() -> Path:
    here = Path(__file__).resolve().parent
    if (here / "index.html").exists():
        return here
    if (here.parent / "index.html").exists():
        return here.parent
    return Path.cwd()


def fetch_chicago_weather() -> Dict[str, Any]:
    url = (
        "https://api.open-meteo.com/v1/forecast"
        f"?latitude={CHICAGO_LAT}&longitude={CHICAGO_LON}"
        "&current=temperature_2m,apparent_temperature,precipitation"
        "&daily=temperature_2m_max,temperature_2m_min,precipitation_sum"
        "&temperature_unit=fahrenheit&precipitation_unit=inch"
        "&timezone=America%2FChicago&forecast_days=7"
    )
    r = requests.get(url, timeout=20)
    r.raise_for_status()
    data = r.json()
    cur = data.get("current", {})
    daily = data.get("daily", {})
    return {
        "current_temp_f": round(float(cur.get("temperature_2m", 30.0)), 1),
        "feels_like_f": round(float(cur.get("apparent_temperature", 22.0)), 1),
        "weekly_low_f": round(float(min(daily.get("temperature_2m_min") or [26.0])), 1),
        "weekly_high_f": round(float(max(daily.get("temperature_2m_max") or [40.0])), 1),
        "weekly_precip_in": round(float(sum(daily.get("precipitation_sum") or [0.0])), 2),
    }


def sanitize_output(text: str) -> str:
    cleaned = re.sub(r"\$\s*\d[\d,.\s]*", "upfront flat-rate assessment", text)
    cleaned = cleaned.replace("$", "")
    cleaned = re.sub(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", DISPATCH_PHONE, cleaned)
    cleaned = re.sub(r"<\s*/?\s*(form|input|textarea|select|button)[^>]*>", "", cleaned, flags=re.I)
    return cleaned.strip()


def generate_guide_via_gemini(weather: Dict[str, Any], today_iso: str) -> Dict[str, Any]:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY secret is required.")

    prompt = (
        f"You are a licensed Master Plumber at WaterDro in Chicago, IL writing the weekly plumbing guide for {today_iso}.\n"
        f"Live Chicago Open-Meteo Forecast: Current {weather['current_temp_f']}F (Feels {weather['feels_like_f']}F), "
        f"7-Day Low {weather['weekly_low_f']}F, 7-Day High {weather['weekly_high_f']}F, "
        f"7-Day Precipitation {weather['weekly_precip_in']} inches.\n"
        "STRICT RULES:\n"
        "1. Tailor advice to Chicago Vintage Greystones, Two-Flats, Basement Homes, High-Rises, and ZIPs 60614, 60657, 60601, 60622, 60647.\n"
        "2. NEVER include any email address, form, price, or dollar sign ($).\n"
        f"3. Use ONLY phone call CTA {DISPATCH_PHONE}.\n"
        '4. Return valid JSON ONLY with keys: "badge", "headline", "summary", and "tips" (array of 3 short strings).'
    )

    raw_text = ""
    try:
        from google import genai  # type: ignore

        client = genai.Client(api_key=api_key)
        resp = client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
        raw_text = resp.text or ""
    except ImportError:
        endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.6},
        }
        res = requests.post(endpoint, json=payload, timeout=45)
        res.raise_for_status()
        raw_text = res.json()["candidates"][0]["content"]["parts"][0]["text"]

    m = re.search(r"\{.*\}", raw_text, flags=re.S)
    if not m:
        raise ValueError("Gemini output did not contain JSON.")
    obj = json.loads(m.group(0))

    return {
        "badge": sanitize_output(str(obj.get("badge", "Weekly Chicago Weather Alert"))),
        "headline": sanitize_output(str(obj.get("headline", "Chicago Pipe & Sewer Weather Advisory"))),
        "summary": sanitize_output(str(obj.get("summary", ""))),
        "tips": [sanitize_output(str(x)) for x in (obj.get("tips") or [])[:3]],
    }


def build_article_block(article: Dict[str, Any], weather: Dict[str, Any], today_iso: str) -> str:
    tips_li = "".join(
        f'<li style="margin-bottom:4px;">✓ {html.escape(t)}</li>' for t in article["tips"]
    )
    return f"""{START_MARKER}
                        <div class="new-news-item" style="border-color: #0284c7; background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%);">
                            <div style="width:100%;">
                                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                                    <span style="background:#003B5C; color:#22d3ee; font-size:11px; font-weight:800; padding:3px 10px; border-radius:999px; text-transform:uppercase;">🤖 {html.escape(article['badge'])}</span>
                                    <span style="font-size:12px; color:#64748b; font-weight:700;">Updated {today_iso} &bull; Chicago {weather['current_temp_f']}°F (7-Day Low {weather['weekly_low_f']}°F)</span>
                                </div>
                                <h4 style="font-size: 20px; font-weight: 800; margin-bottom: 6px; color: #003B5C;">{html.escape(article['headline'])}</h4>
                                <p style="color: #475569; margin-bottom: 8px;">{html.escape(article['summary'])}</p>
                                <ul style="list-style:none; padding:0; margin:0 0 8px 0; font-size:0.88rem; color:#1e293b; font-weight:600;">{tips_li}</ul>
                                <a href="{DISPATCH_TEL}" style="font-size:0.86rem; font-weight:800; color:#0284c7; text-decoration:none;">📞 Call 24/7 Chicago Dispatch: {DISPATCH_PHONE} &rarr;</a>
                            </div>
                        </div>
                        {END_MARKER}"""


def main() -> int:
    root = resolve_repo_root()
    index_file = root / "index.html"
    sitemap_file = root / "sitemap.xml"
    if not index_file.exists():
        print("index.html not found", file=sys.stderr)
        return 1

    today_iso = dt.date.today().isoformat()
    weather = fetch_chicago_weather()
    article = generate_guide_via_gemini(weather, today_iso)
    block = build_article_block(article, weather, today_iso)

    html_text = index_file.read_text(encoding="utf-8")
    pattern = re.compile(re.escape(START_MARKER) + r".*?" + re.escape(END_MARKER), flags=re.S)
    if not pattern.search(html_text):
        raise RuntimeError("AUTO_SEO_ARTICLE_START marker missing in index.html")

    html_text = pattern.sub(lambda _: block, html_text, count=1)
    html_text = re.sub(
        r'(<meta\s+name="article:modified_time"\s+content=")[^"]*(")',
        rf"\g<1>{today_iso}\2",
        html_text,
    )
    index_file.write_text(html_text, encoding="utf-8")

    if sitemap_file.exists():
        sm = sitemap_file.read_text(encoding="utf-8")
        sm = re.sub(r"<lastmod>[^<]+</lastmod>", f"<lastmod>{today_iso}</lastmod>", sm)
        sitemap_file.write_text(sm, encoding="utf-8")

    print(f"Updated Chicago Weekly Guide ({today_iso}): {article['headline']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
