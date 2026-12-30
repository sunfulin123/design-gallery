# Design Gallery for Synapse Studio

[Browse the live gallery](https://sunfulin123.github.io/design-gallery/). Maintain the templates, styles, interactive components and design systems that appear in the Design Studio library. Synapse Studio includes an offline collection and checks this repository for signed updates.

## Edit the library

Work on `main`. Copy a nearby example when creating a new entry and keep its identifier stable when updating it.

| Directory | What to edit |
| --- | --- |
| [Templates](templates) | Add a folder named `login__slug` with a `design.json` manifest, English screen titles, HTML pages and local assets. List each page in the manifest. |
| [Styles](styles) | Update the style card, palette and usage guidance. |
| [Components](components) | Add a self-contained HTML preview with matching file name and metadata ID. See the [component guide](components/README.md). |
| [Design systems](systems) | Include the manifest, tokens and component showcase. |

[Talkdesk Cobalt](styles/sunfulin123__talkdesk-cobalt) and [synapse](styles/sunfulin123__synapse) use the same `style.json` format as other styles. Set preview defaults there. For featured styles, supply `tokens.css` and `DESIGN.md` together to include live theme bindings and design checks in the signed catalog. Their order in [featured.json](policy/featured.json) controls their position in Styles.

To refresh the component previews, run `node scripts/component-previews.mjs` with Chrome installed. Review both sheets in [components/previews](components/previews) and commit them with the grid. A component with changed bytes stays live without a still until the next refresh.

Use English for template content, preserve source credits and publish only assets you can redistribute. The repository is public. Keep private packages and credentials out of it.

## Publish an update

A push to `main` starts [Publish Studio assets](../../actions/workflows/publish.yml). The workflow validates entries, renders changed previews, builds the content batches and signs the catalog. It skips publication when the catalog is unchanged. To retry, run the workflow on `main`.

The [studio-assets branch](../../tree/studio-assets) holds the live catalog and versioned archives. Its [release guide](STUDIO-ASSETS.md) explains verification. The archives on `main` are a historical snapshot. Do not edit them to publish updates.

Open Design Studio in Synapse Studio and refresh the library to check for updates. New previews appear in the library, and the app downloads full template files when you use them. Existing project files stay unchanged.

## Local validation

Use Node.js 24 and Chrome. Run `npm ci --ignore-scripts`, then `npm test`. For a release rehearsal, check out the distribution with `git worktree add --detach published origin/studio-assets` and run `node scripts/studio-release.mjs`. The build uses temporary directories named `shots`, `prev`, `out` and `release`. Signing requires the release environment on GitHub.

## Credits

The collection builds on the [DSH Design Gallery](https://github.com/OrderG-X/dsh-design-gallery) and [Design Studio](https://github.com/OrderG-X/dsh-design-studio). See the [license](LICENSE), individual asset credits and [component notices](components/THIRD_PARTY_NOTICES.md).
