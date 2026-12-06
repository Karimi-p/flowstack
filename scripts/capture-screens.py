"""Capture product screenshots for src/assets/screens/ (1280x800 at 1.25x = 1600x1000, phones at 2x).

Run each product locally in its demo mode first, then:
  python3 scripts/capture-screens.py [duka] [nms] [fundi] [mnoc]

Defaults: DukaFlow on :3101 (/demo), Nanyuki Machinery on :3102 (demo mode, no Supabase env vars),
Nanyuki Fundi on :3103, Micro-NOC on :8000 in simulator mode with an admin user. Override with
DUKA_URL, NMS_URL, FUNDI_URL, MNOC_URL, MNOC_USER, MNOC_PASSWORD and CHROMIUM_PATH.
Phone shots (*-phone.png) are captured too but not used on the site yet.
Close-ups (the *-crop.png files) are cut from the full screenshots afterwards; see README.
"""
import os
import pathlib
import sys
from playwright.sync_api import sync_playwright

OUT = str(pathlib.Path(__file__).resolve().parent.parent / "src" / "assets" / "screens") + "/"
DUKA = os.environ.get("DUKA_URL", "http://localhost:3101")
NMS = os.environ.get("NMS_URL", "http://localhost:3102")
FUNDI = os.environ.get("FUNDI_URL", "http://localhost:3103")
MNOC = os.environ.get("MNOC_URL", "http://localhost:8000")
MNOC_USER = os.environ.get("MNOC_USER", "admin")
MNOC_PASSWORD = os.environ.get("MNOC_PASSWORD", "")
which = sys.argv[1:] or ['duka','nms','fundi','mnoc']
def ctx(b, cookie=None, w=1280, h=800, dpr=1.25):
    c = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=dpr)
    if cookie: c.add_cookies([cookie])
    return c
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
    if 'duka' in which:
        c = ctx(b); pg = c.new_page()
        pg.goto(DUKA+'/demo', wait_until='networkidle')
        for name in ['Maize flour 2kg','Maize flour 2kg','Sugar 1kg','Cooking oil 1L','Tea leaves 250g']:
            pg.get_by_role('button', name=name).first.click(); pg.wait_for_timeout(120)
        pg.get_by_text('M-Pesa', exact=True).first.click(); pg.wait_for_timeout(300)
        pg.screenshot(path=OUT+'dukaflow-till.png')
        pg.evaluate("window.scrollTo(0, 0)")
        pg.get_by_text('Cash', exact=True).first.click(); pg.wait_for_timeout(200)
        pg.get_by_role('button', name='Complete sale').click(); pg.wait_for_timeout(900)
        pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(200)
        pg.screenshot(path=OUT+'dukaflow-receipt.png')
        pg.get_by_text('Shop today', exact=True).first.click(); pg.wait_for_timeout(600)
        pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(200)
        pg.screenshot(path=OUT+'dukaflow-today.png')
        c.close()
        # phone
        c = ctx(b, w=390, h=844, dpr=2); pg = c.new_page()
        pg.goto(DUKA+'/demo', wait_until='networkidle')
        for name in ['Maize flour 2kg','Sugar 1kg','Cooking oil 1L']:
            pg.get_by_role('button', name=name).first.click(); pg.wait_for_timeout(120)
        pg.screenshot(path=OUT+'dukaflow-phone.png')
        c.close()
    if 'nms' in which:
        hirer = {"name":"nms_demo_user","value":"demo-hirer-1","url":NMS}
        owner = {"name":"nms_demo_user","value":"demo-owner-1","url":NMS}
        for name, url, ck in [('nms-home','/',None),('nms-booking','/bookings/demo-bk-k8x3n1',hirer),('nms-owner','/owner',owner),('nms-search','/machines',None)]:
            c = ctx(b, ck); pg = c.new_page(); pg.goto(NMS+url, wait_until='networkidle'); pg.wait_for_timeout(500)
            pg.screenshot(path=OUT+name+'.png'); c.close()
        c = ctx(b, None, w=390, h=844, dpr=2); pg = c.new_page(); pg.goto(NMS+'/', wait_until='networkidle'); pg.wait_for_timeout(400)
        pg.screenshot(path=OUT+'nms-phone.png'); c.close()
    if 'fundi' in which:
        for name, url in [('fundi-home','/en'),('fundi-home-sw','/sw'),('fundi-book','/en/book')]:
            c = ctx(b); pg = c.new_page(); pg.goto(FUNDI+url, wait_until='networkidle'); pg.wait_for_timeout(500)
            pg.screenshot(path=OUT+name+'.png'); c.close()
        c = ctx(b, None, w=390, h=844, dpr=2); pg = c.new_page(); pg.goto(FUNDI+'/en', wait_until='networkidle'); pg.wait_for_timeout(400)
        pg.screenshot(path=OUT+'fundi-phone.png'); c.close()
    if 'mnoc' in which:
        c = ctx(b); pg = c.new_page()
        pg.goto(MNOC+"/login"); pg.fill("input[name=username]", MNOC_USER); pg.fill("input[name=password]", MNOC_PASSWORD); pg.click("button[type=submit]"); pg.wait_for_url(MNOC+"/")
        pg.wait_for_timeout(1000); pg.screenshot(path=OUT+'micronoc-overview.png')
        pg.goto(MNOC+"/incidents", wait_until='networkidle'); pg.wait_for_timeout(800); pg.screenshot(path=OUT+'micronoc-incidents.png')
        href = pg.eval_on_selector("a[href^='/incidents/']", "a => a.getAttribute('href')")
        pg.goto(MNOC+href, wait_until='networkidle'); pg.wait_for_timeout(800); pg.screenshot(path=OUT+'micronoc-incident.png')
        pg.goto(MNOC+"/routers", wait_until='networkidle'); pg.wait_for_timeout(500)
        href = pg.eval_on_selector("a[href^='/routers/']", "a => a.getAttribute('href')")
        pg.goto(MNOC+href, wait_until='networkidle'); pg.wait_for_timeout(1500); pg.screenshot(path=OUT+'micronoc-router.png')
        c.close()
        c = ctx(b, w=390, h=844, dpr=2); pg = c.new_page()
        pg.goto(MNOC+"/login"); pg.fill("input[name=username]", MNOC_USER); pg.fill("input[name=password]", MNOC_PASSWORD); pg.click("button[type=submit]"); pg.wait_for_url(MNOC+"/")
        pg.wait_for_timeout(800); pg.screenshot(path=OUT+'micronoc-phone.png'); c.close()
    b.close()
print('ok')
