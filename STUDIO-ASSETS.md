# Design Gallery distribution

This branch contains the signed catalog for [the source snapshot](https://github.com/sunfulin123/design-gallery/tree/11dff53d40ec74ade7483088b5ffe66c2c4aba09), its versioned content batches and the media archives.

- `latest.json` identifies the current catalog. The catalog includes the original index and Ed25519 signature. Historical submission links in the signed bytes are provenance only.
- `dsh-design-gallery-packs` contains the files and screenshots referenced by that index. See [LICENSE](LICENSE) and the source tree for credits.
- The media archives contain 18 OFL fonts, 1,396 MIT icons, 64 CC0 photos and 199 CC0 museum images. See the notices inside each archive.
- Verify the downloaded archives with `shasum -a 256 -c SHA256SUMS`. Clients verify the catalog signature and individual content hashes separately.

Keep existing version paths immutable. Publish new batches and the corresponding signed catalog before updating the version pointer. Edit designs on [main](https://github.com/sunfulin123/design-gallery/tree/main).
