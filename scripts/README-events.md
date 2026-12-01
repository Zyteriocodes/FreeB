# Event data maintenance

- **Canonical file:** `events.json`
- **Refresh verified bundle:** `node scripts/expand-events.mjs` (merges curated additions; does not scrape SPAs)
- **Reliable public sources:** Student Affairs events page, `music.virginia.edu/events-list`, `arts.virginia.edu/calendar`, `lightingofthelawn.com`, City of Charlottesville calendar, Visit Charlottesville
- **Manual only:** Hoos Involved (Campus Labs SPA), Instagram, Eventbrite (varies), UPC behind Cloudflare
- **GitHub Actions:** Not configured — no stable machine-readable feed without scraping restricted sites

Student-submitted tips live in `localStorage` (`freeb-submitted-events`) via Host → Student.