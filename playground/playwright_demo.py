"""
Playwright Demo - Browser Automation

Playwright requires browser binaries. To use locally:
    pip install playwright
    playwright install --with-deps chromium

Example - scrape a page title:

    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("https://example.com")
        print(f"Title: {page.title()}")
        print(f"H1: {page.inner_text('h1')}")
        browser.close()

Example - take a screenshot:

    page.goto("https://example.com")
    page.screenshot(path="screenshot.png")

Example - fill a form:

    page.goto("https://example.com/login")
    page.fill("#username", "myuser")
    page.fill("#password", "mypass")
    page.click("button[type=submit]")
"""

print("Playwright Demo - Reference Snippets")
print("=" * 40)
print()
print("This file contains ready-to-use Playwright code snippets.")
print("To run them, set up Playwright locally:")
print()
print("  pip install playwright")
print("  playwright install --with-deps chromium")
print()
print("Then uncomment the examples above and run this script.")
print()
print("Playwright is installed in this env but browser binaries")
print("require system packages not available here.")
