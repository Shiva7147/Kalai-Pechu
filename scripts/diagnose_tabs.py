from playwright.sync_api import sync_playwright

errors = []
console_msgs = []

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('console', lambda msg: console_msgs.append(f"{msg.type}: {msg.text}"))
    page.goto('http://localhost:3000', wait_until='networkidle')
    page.wait_for_timeout(1000)
    
    tabs = ['Voice Tag & QR', 'Buyer Showcase', 'Expose Fakes', 'Value Chain', 'Spoken Desk']
    for t in tabs:
        print(f"\n--- Testing tab: {t} ---")
        try:
            # find button with exact text
            btn = page.locator(f"button:has-text('{t}')").first
            btn.click()
            page.wait_for_timeout(1500)
            print(f"Content length after clicking {t}: {len(page.content())}")
            if "Application error" in page.content() or "client-side exception" in page.content():
                print(f"CRASH ON {t}!")
        except Exception as ex:
            print(f"Click failed: {ex}")

    browser.close()

print("\n=== CONSOLE ERRORS ===")
for err in errors:
    print("PAGE ERROR:", err)

print("\n=== CONSOLE LOGS (WARNINGS & ERRORS) ===")
for msg in console_msgs:
    if "error" in msg.lower() or "warn" in msg.lower() or "exception" in msg.lower():
        print(msg)
