# Changelog

## [Unreleased]

## [0.4.1] - 2026-12-15

### Fixed

- Nexus: current `/games/<game>/mods/<id>` URLs are recognised, files-tab versions match as whole tokens, Hide filter rows ignore untrusted clicks and each filter has its own removed class, and only the page's own `nxm` links are sent without a click.
- Modrinth and Paradox install cards render; a leftover canonical after in-place navigation is ignored.
- CurseForge picks the install link for this file; the market installs the mod on screen after in-place navigation.
- Links over 8 KiB and link messages from Thunderstore tabs are refused before the native host; native-host string fields are capped.
- Profile copy shows when a result reply has no state; the newest overlapping update check wins; detached card hosts are dropped before a new one is tracked.
- Source labels are looked up as own properties, so `__proto__` stays a string; negated obsolete status words are skipped.
- The package leaves out `canon.toml` and CODEOWNERS; the manifest description names four sites, under the Chrome Web Store's five-brand limit.
- CI pins gate v0.10.6's real checksum; the pre-push hook runs the gate without the hook's `GIT_DIR`.
