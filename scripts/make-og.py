"""Render Open Graph images (1200x630) and the touch icon into public/.

Usage: python3 scripts/make-og.py   (needs: pip install playwright && playwright install chromium)
"""
import os
import pathlib
import tempfile
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONT = (PUBLIC / "fonts" / "schibsted-grotesk-latin-wght-normal.woff2").as_uri()
WORDMARK = (PUBLIC / "karlion-wordmark.svg").as_uri()

PAGES = {
    "default": ("Software, AI agents and networks for Kenyan businesses.", "Nairobi, Kenya"),
    "products": ("Products we build and run", "DukaFlow, RentFlow, AscendX, Micro-NOC, Nanyuki Machinery, Nanyuki Fundi"),
    "agents": ("Our AI agents draft. People decide.", "What each agent does, what it touches and where a person approves"),
    "services": ("Software, AI agents, networks and websites", "Services"),
    "work": ("Client work", "Youngstar Lifting Services, Esther Jael Sau"),
    "about": ("A Nairobi engineering company that builds for all of Kenya", "About Karlion"),
    "contact": ("Talk to us", "WhatsApp +254 769 234 247"),
    "faq": ("Questions and answers", "Quotes, ownership, hosting, M-Pesa, eTIMS and AI agents"),
    "security": ("Security and trust", "How Karlion handles data"),
    "journal": ("Journal", "Engineering notes from Karlion"),
    "dukaflow": ("DukaFlow", "Sales, stock, customers and receipts for Kenyan shops, with a till that works offline."),
    "rentflow": ("RentFlow", "Rental property management with M-Pesa rent records."),
    "ascendx": ("AscendX", "Adventure and cycling trip booking across Kenya."),
    "micro-noc": ("Micro-NOC", "MikroTik network monitoring for ISPs. In development."),
    "nanyuki-machinery": ("Nanyuki Machinery", "Farm and construction machinery hire for Laikipia. In development."),
    "nanyuki-fundi": ("Nanyuki Fundi", "Request a checked fundi in Nanyuki. In development."),
    "journal-offline-till": ("A till that keeps selling when the internet drops", "Journal, DukaFlow"),
    "journal-etims": ("Wiring KRA eTIMS before approval", "Journal, DukaFlow"),
    "journal-micro-noc": ("Watching 200 subscribers on MikroTik without drowning in alerts", "Journal, Micro-NOC"),
    "journal-agents": ("Our AI agents draft. People decide.", "Journal, AI agents"),
    "journal-laikipia": ("Booking a tractor by WhatsApp: designing for Laikipia", "Journal, Nanyuki Machinery and Nanyuki Fundi"),
}

TEMPLATE = """<!doctype html><html><head><style>
@font-face {{ font-family: S; src: url('{font}'); font-weight: 400 900; }}
* {{ margin: 0; box-sizing: border-box; }}
body {{ width: 1200px; height: 630px; background: #f5f3ee; color: #15173a; font-family: S, sans-serif;
  display: flex; flex-direction: column; justify-content: space-between; padding: 72px 80px 0; }}
img {{ width: 220px; }}
h1 {{ font-size: {size}px; font-weight: 740; letter-spacing: -0.04em; line-height: 1.02; max-width: 980px; }}
p {{ font-size: 30px; color: #50556a; margin-top: 22px; max-width: 980px; }}
.eq {{ margin: 0 -80px; height: 10px; background: #e8b422; }}
.foot {{ display: flex; justify-content: space-between; font-size: 22px; color: #50556a; padding: 18px 0 30px; }}
</style></head><body>
<img src="{wordmark}" alt="">
<div><h1>{title}</h1><p>{sub}</p></div>
<div><div class="eq"></div><div class="foot"><span>Karlion, Nairobi</span><span>1°17′S 36°49′E</span></div></div>
</body></html>"""

ICON = """<!doctype html><html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64">
<rect width="64" height="64" fill="#15173A"/><circle cx="30" cy="35" r="14.5" fill="none" stroke="#F5F3EE" stroke-width="6.5"/>
<circle cx="47" cy="15" r="5.5" fill="#E8B422"/></svg></body></html>"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    (PUBLIC / "og").mkdir(exist_ok=True)
    for slug, (title, sub) in PAGES.items():
        size = 88 if len(title) < 30 else (72 if len(title) < 50 else 62)
        tmp = pathlib.Path(tempfile.gettempdir()) / "karlion-og.html"
        tmp.write_text(TEMPLATE.format(font=FONT, wordmark=WORDMARK, title=title, sub=sub, size=size), encoding="utf-8")
        page.goto(tmp.as_uri())
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(150)
        page.screenshot(path=str(PUBLIC / "og" / f"{slug}.png"))
    icon = browser.new_page(viewport={"width": 180, "height": 180})
    icon.set_content(ICON)
    icon.screenshot(path=str(PUBLIC / "apple-touch-icon.png"))
    browser.close()
print("done")
