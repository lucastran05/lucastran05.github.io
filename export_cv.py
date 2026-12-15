"""Print the local CV with Chrome, preserving its A4 layout and links."""
from base64 import b64encode
from pathlib import Path
from playwright.sync_api import sync_playwright

folder = Path(__file__).resolve().parent.parent
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.goto((folder / "CV-DevOps-Intern.html").as_uri())
    filename = page.locator(".download").get_attribute("download")
    pdf = page.pdf(path=folder / filename, prefer_css_page_size=True, print_background=True)
    browser.close()

encoded = b64encode(pdf).decode("ascii")
(folder / "CV-DevOps-Intern.offline.js").write_text(
    f"document.querySelector('.download').href = 'data:application/pdf;base64,{encoded}';",
    encoding="ascii",
)
