# synapse

synapse · Synapse Studio plugin UI. Scope variables to the plugin root and allow overrides. Use the current SS theme in the host, a light or dark color scheme in an isolated prototype. Keep the shell outside the plugin.

Keep every host binding and its adaptive fallback, including when fixing contrast. Avoid fixed colors in both light and dark mode. For contrast adjustments mix CanvasText and Canvas or existing tokens. Never override host colors in a media query.

Bind content, data, states and actions through props and i18n. Provide replaceable slots for title, description, items, selectedId, status, primaryAction, emptyState, errorState.

Prefer @synapse-studio/ui-components, then public DSH primitives. Use the tokens for type, color, spacing and control geometry. Support keyboard focus, disabled, loading, empty and error states. Test both themes and narrow panels.

When filtering, check the actual visible rows and their labels after toggling both ways. Grid and flex must respect hidden.
