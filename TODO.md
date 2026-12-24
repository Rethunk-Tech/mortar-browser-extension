# TODO

Work that is decided but not built. `AGENTS.md` and `docs/` describe what
exists; this file is the only place that describes what does not.

## The store listings are not submitted

The release zip, the paste guides in `docs/store/` and the 1280x800 popup and
options screenshots are ready. The maintainer submits to the Chrome Web Store and
Edge Add-ons by hand. AMO is signed from CI on the unlisted channel only; the
public AMO listing is submitted by hand.

### Read

- `docs/store/chrome-web-store.md`
- `docs/store/edge-addons.md`
- `docs/store/firefox-amo.md`

### Traps

- AMO signs each version once and 0.4.0 is signed on the unlisted channel, so the
  public listing needs 0.4.1 or later.
- The listed upload drops `browser_specific_settings.gecko.update_url` from its
  manifest; `docs/store/firefox-amo.md` has the steps.

### Acceptance

- The maintainer has submitted the Chrome Web Store, Edge Add-ons and public AMO
  listings, and each store has published its listing.
