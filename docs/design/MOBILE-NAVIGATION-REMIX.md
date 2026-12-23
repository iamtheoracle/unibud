# Mobile navigation remix
## Scope
Add a four-destination navigation shell around the existing authenticated home without removing its spaces or changing account/profile authorization. Home, Search, Notifications and Chat are shell destinations. Search, Notifications and Chat currently show explicit unavailable states, not live data. This is not a completed messaging or discovery implementation.

## Design
Mobile-first fixed bottom bar, safe-area padding, labelled icons, visible keyboard focus, responsive desktop width. The existing home remains mounted when switching tabs. Staff routes are not included in the consumer navigation.

## Verification and next work
- Implement real session-authorized search, notifications and chat using the existing governed contracts; enforce privacy and account/profile scope server-side.
- Verify mobile and desktop layout, keyboard and screen-reader behavior, safe-area overlap, tab switching, session expiry and staff isolation.
- Run web build, lint, typecheck, browser tests and PostgreSQL security checks on the exact head.
- No deployment, merge, production data or provider activation is authorized by this change.
