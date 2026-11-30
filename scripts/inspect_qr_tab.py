from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})
    
    page.on('pageerror', lambda err: print(f"PAGE_ERROR: {err}"))
    page.on('console', lambda msg: print(f"CONSOLE_{msg.type.upper()}: {msg.text}"))
    
    page.goto('http://localhost:3000', wait_until='networkidle')
    print("Page loaded.")
    
    btn = page.locator("button:has-text('Voice Tag & QR')").first
    print("Clicking Voice Tag & QR...")
    btn.click()
    page.wait_for_timeout(2000)
    
    browser.close()
