"""Render Open Graph images (1200x630) and the touch icon into public/.

Usage: python3 scripts/make-og.py   (needs: pip install playwright && playwright install chromium)
"""
import pathlib
import tempfile
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONT = (PUBLIC / "fonts" / "schibsted-grotesk-latin-wght-normal.woff2").as_uri()
WORDMARK = (PUBLIC / "karlion-wordmark.svg").as_uri()

PAGES = {
    "default": ("Software for the businesses that keep Kenya running.", "Nanyuki, Kenya"),
    "products": ("Products we build and run", "DukaFlow, RentFlow, AscendX, Micro-NOC, Nanyuki Machinery"),
    "services": ("Software, websites, networks and automation", "Services"),
    "work": ("Client work", "Youngstar Lifting Services, Esther Jael Sau"),
    "about": ("A software company at the foot of Mount Kenya", "About Karlion"),
    "contact": ("Talk to us", "WhatsApp +254 769 234 247"),
    "dukaflow": ("DukaFlow", "Sales, stock, customers, receipts and invoicing for Kenyan shops."),
    "rentflow": ("RentFlow", "Rental property management with M-Pesa rent collection."),
    "ascendx": ("AscendX", "Adventure and cycling trip booking across Kenya."),
    "micro-noc": ("Micro-NOC", "MikroTik network monitoring for ISPs. In development."),
    "nanyuki-machinery": ("Nanyuki Machinery", "Farm and construction equipment hire for Laikipia. In development."),
}

TEMPLATE = """<!doctype html><html><head><style>
@font-face {{ font-family: S; src: url('{font}'); font-weight: 400 900; }}
* {{ margin: 0; box-sizing: border-box; }}
body {{ width: 1200px; height: 630px; background: #f4f5f0; color: #17211d; font-family: S, sans-serif;
  display: flex; flex-direction: column; justify-content: space-between; padding: 72px 80px 0; }}
img {{ width: 220px; }}
h1 {{ font-size: {size}px; font-weight: 740; letter-spacing: -0.04em; line-height: 1.02; max-width: 980px; }}
p {{ font-size: 30px; color: #535c55; margin-top: 22px; max-width: 980px; }}
.eq {{ margin: 0 -80px; height: 10px; background: #f3c623; }}
.foot {{ display: flex; justify-content: space-between; font-size: 22px; color: #535c55; padding: 18px 0 30px; }}
</style></head><body>
<img src="{wordmark}" alt="">
<div><h1>{title}</h1><p>{sub}</p></div>
<div><div class="eq"></div><div class="foot"><span>Karlion, Nanyuki</span><span>0°01′N 37°04′E</span></div></div>
</body></html>"""

ICON = """<!doctype html><html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64">
<rect width="64" height="64" fill="#1F4D3A"/><circle cx="32" cy="32" r="16.5" fill="none" stroke="#F4F5F0" stroke-width="7"/>
<rect x="9" y="29" width="46" height="6" fill="#F3C623"/></svg></body></html>"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    (PUBLIC / "og").mkdir(exist_ok=True)
    for slug, (title, sub) in PAGES.items():
        size = 88 if len(title) < 30 else 72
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
