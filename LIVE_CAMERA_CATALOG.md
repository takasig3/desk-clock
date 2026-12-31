# Desk Clock live-camera catalog
`assets/live-cameras.json` is the single publication manifest for both /ja/ and /en/. It is read on page load and refreshed every six hours while open; reload to obtain newly published changes immediately. Independent of the tourism photo feed.
Only official HTTPS iframe players are supported in v1. HLS-only candidates stay pending until a compatible authorized player is integrated. No raw stream extraction or circumventing restrictions. No paid licenses or acquisition commitments without user approval.
Each camera entry uses:
```json
{
  "id":"stable-lowercase-id",
  "status":"pending",
  "type":"iframe",
  "city":"EXISTING CITY OR NEW CAPITALIZED CITY",
  "cityJa":"都市名",
  "region":"Asia",
  "timeZone":"Asia/Tokyo",
  "title":"Camera title",
  "provider":"Rights holder",
  "sourceUrl":"https://example.invalid/source",
  "embedUrl":"https://example.invalid/player",
  "rightsUrl":"https://example.invalid/terms",
  "rightsEvidence":"Record the precise permission, restrictions and evidence. Do not assume.",
  "rightsCheckedAt":"2026-12-31T00:00:00Z",
  "license":"Commercial embedding permission",
  "attribution":"Exact required visible attribution",
  "commercialEmbeddable":false,
  "adSupportedSiteAllowed":false,
  "free":false,
  "noYouTube":false,
  "continuousVideo":false,
  "test":{"externalEmbed":false,"autoplayMuted":false,"playedSeconds":0,"checkedAt":"2026-12-31T00:00:00Z","notes":"Not tested; record origin, browser, video movement and iPad status."}
}
```
Use stable ID and verified city/time zone (never relabel an unrelated stream as a popular city).
Status: pending, approved, suspended, rejected. Never mark approved until explicit applicable commercial and advertising-site permission and all mandatory playback checks are verified; the required attribution must fit the existing visible credit line (otherwise hold). Keep history and evidence in entries; do not publish legal correspondence, secrets, tokens, or personal data. No YouTube as underlying player. Continuous actual video movement for at least 30 seconds, muted autoplay, third-party embedded context, and HTTPS are mandatory. Test the same player URL/parameters and any production domain restriction. If iPad untested, say so in notes. In case of failed playback, expired permission, or changed terms, suspend immediately on confirmed issue, retry independently and only reinstate after passing. Client hides entries with tests older than 30 days or rights checks older than 90 days. On manifest failure it displays existing photo alternatives, not unchecked new players. Recheck active sources before expiry; do not merely change the dates without verification. De-duplicate by id, player URL and actual camera. Use GitHub current blob SHA and update only this manifest on routine runs. Verify public manifest after deployment; do not claim success without it. Existing unverified legacy iframe inventory is not auto-enabled. No added live provider is implied by the empty seed catalog.
