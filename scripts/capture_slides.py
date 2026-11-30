import os
import time
from playwright.sync_api import sync_playwright

output_dir = 'd:/HACKATHONS/kalai-pechu/public/video/frames'
os.makedirs(output_dir, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})
    page.goto('http://localhost:3000', wait_until='networkidle')
    page.wait_for_timeout(2000)
    
    # 01 - Hero & Mission
    page.evaluate('window.scrollTo(0, 0)')
    page.wait_for_timeout(500)
    page.screenshot(path=os.path.join(output_dir, '01_hero.png'))
    print("Captured 01_hero.png")

    # 02 - Studio & Live Audio / Artisan Profile
    page.evaluate('window.scrollTo(0, 520)')
    page.wait_for_timeout(800)
    page.screenshot(path=os.path.join(output_dir, '02_studio.png'))
    print("Captured 02_studio.png")

    # 03 - Forensic Specs & Certifying Bodies
    page.evaluate('window.scrollTo(0, 1100)')
    page.wait_for_timeout(800)
    page.screenshot(path=os.path.join(output_dir, '03_specs.png'))
    print("Captured 03_specs.png")

    # 04 - Voice Tag & QR tab
    tabs = page.query_selector_all('button')
    for tab in tabs:
        text = tab.inner_text()
        if 'Voice Tag' in text:
            tab.click()
            break
    page.wait_for_timeout(1000)
    page.evaluate('window.scrollTo(0, 0)')
    page.screenshot(path=os.path.join(output_dir, '04_qr_passport.png'))
    print("Captured 04_qr_passport.png")

    # 05 - Buyer Showcase
    for tab in page.query_selector_all('button'):
        if 'Buyer Showcase' in tab.inner_text():
            tab.click()
            break
    page.wait_for_timeout(1000)
    page.evaluate('window.scrollTo(0, 0)')
    page.screenshot(path=os.path.join(output_dir, '05_buyer_showcase.png'))
    print("Captured 05_buyer_showcase.png")

    # 06 - Expose Fakes
    for tab in page.query_selector_all('button'):
        if 'Expose Fakes' in tab.inner_text():
            tab.click()
            break
    page.wait_for_timeout(1000)
    page.evaluate('window.scrollTo(0, 0)')
    page.screenshot(path=os.path.join(output_dir, '06_expose_fakes.png'))
    print("Captured 06_expose_fakes.png")

    # 07 - Value Chain & ONDC Fair Realization
    for tab in page.query_selector_all('button'):
        if 'Value Chain' in tab.inner_text():
            tab.click()
            break
    page.wait_for_timeout(1000)
    page.evaluate('window.scrollTo(0, 0)')
    page.screenshot(path=os.path.join(output_dir, '07_value_chain.png'))
    print("Captured 07_value_chain.png")

    browser.close()
    print("All slides captured!")
