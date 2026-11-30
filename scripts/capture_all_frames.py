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
    
    # 01 - Hero
    page.evaluate('window.scrollTo(0, 0)')
    page.wait_for_timeout(500)
    page.screenshot(path=os.path.join(output_dir, '01_hero.png'))
    print("01_hero.png")

    # 02 - Artisan Studio
    page.evaluate('window.scrollTo(0, 480)')
    page.wait_for_timeout(800)
    page.screenshot(path=os.path.join(output_dir, '02_studio.png'))
    print("02_studio.png")

    # 03 - Specs & Certifications
    page.evaluate('window.scrollTo(0, 1050)')
    page.wait_for_timeout(800)
    page.screenshot(path=os.path.join(output_dir, '03_specs.png'))
    print("03_specs.png")

    # Helper to click tabs safely
    def click_tab(name):
        page.evaluate('window.scrollTo(0, 0)')
        page.wait_for_timeout(400)
        btn = page.locator(f"button:has-text('{name}')").first
        btn.click()
        page.wait_for_timeout(1500)

    # 04 - Voice Tag & QR
    click_tab('Voice Tag & QR')
    page.screenshot(path=os.path.join(output_dir, '04_qr_passport.png'))
    print("04_qr_passport.png")

    # 05 - Buyer Showcase
    click_tab('Buyer Showcase')
    page.screenshot(path=os.path.join(output_dir, '05_buyer_showcase.png'))
    print("05_buyer_showcase.png")

    # 06 - Expose Fakes
    click_tab('Expose Fakes')
    page.screenshot(path=os.path.join(output_dir, '06_expose_fakes.png'))
    print("06_expose_fakes.png")

    # 07 - Value Chain
    click_tab('Value Chain')
    page.screenshot(path=os.path.join(output_dir, '07_value_chain.png'))
    print("07_value_chain.png")

    # 08 - Spoken Desk
    click_tab('Spoken Desk')
    page.screenshot(path=os.path.join(output_dir, '08_spoken_desk.png'))
    print("08_spoken_desk.png")

    browser.close()
    print("All frames captured cleanly!")
