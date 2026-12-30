# Design Gallery distribution

This distribution contains the signed catalog, versioned content batches and media archives for [Synapse Studio Design Gallery](https://github.com/sunfulin123/design-gallery/tree/main).

- `latest.json` identifies the current catalog. The catalog includes the index, its Ed25519 signature, thumbnails and interactive components.
- `dsh-design-gallery-packs` contains the files and screenshots referenced by that index. See [LICENSE](LICENSE) and the source tree for credits.
- The media archives contain 18 OFL fonts, 1,396 MIT icons, 64 CC0 photos and 199 CC0 museum images. See the notices inside each archive.
- Verify the downloaded archives with `shasum -a 256 -c SHA256SUMS`. Clients verify the catalog signature and individual content hashes separately.

Keep existing version paths immutable. Publish new batches and the corresponding signed catalog before updating the version pointer. Edit designs on [main](https://github.com/sunfulin123/design-gallery/tree/main).
