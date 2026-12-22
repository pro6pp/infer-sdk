# @pro6pp/infer-core

## 0.1.0-beta.34

### Patch Changes

- Keep a house number and its addition typed before the street when a street is picked, so `15 Albion S` becomes `15 Albion Street, W2 2AS, London, `, and keep a postcode typed first.

## 0.1.0-beta.33

### Patch Changes

- Highlight a name however its apostrophes and hyphens are typed, so `rue de l'eg` marks `Rue de l’Eg` and `saint jean` marks `Saint-Jean`.

## 0.1.0-beta.32

### Patch Changes

- Keep the street, town or postcode typed last when a house number is picked, so `Vestaweg, Leeuwarden` becomes `Vestaweg, Leeuwarden, 1`.

## 0.1.0-beta.31

### Patch Changes

- Replace the whole input when the picked suggestion names a street, house number and town, so nothing typed before it stays in front of the address.

## 0.1.0-beta.30

### Minor Changes

- 2a72975: Remove the point-of-interest support, which the API does not serve: the `types` and `onPlaceSelect` options, the `places` and `selectedPlace` state, the `place` stage, `setPlace()` and the place exports.

## 0.1.0-beta.29

### Patch Changes

- e7b0840: Line up the clear button and dropdown with the input inside a `wrapper` element, wherever the input sits in it.

## 0.1.0-beta.28

### Minor Changes

- Add IT country code

## 0.1.0-beta.27

### Minor Changes

- Retries only network errors and 5xx/429 responses, selectItem returns true when an address is complete, and the docs are corrected.

## 0.1.0-beta.26

### Minor Changes

- Document SDK options in README.

## 0.1.0-beta.25

### Minor Changes

- Improve Places suggestion rendering

## 0.1.0-beta.24

### Minor Changes

- Add support for place of interest suggestions.

## 0.1.0-beta.23

### Minor Changes

- c619441: Visualize close (fuzzy) matches: suggestions tagged exact=false render with the shared characters highlighted (longest common subsequence, accent-folded) and a `pro6pp-item--fuzzy` class with an italic default style.

## 0.1.0-beta.22

### Patch Changes

- f08e222: Highlight the contiguous matched substring in suggestion labels, accent-insensitively, matching the API's infix matching.

## 0.1.0-beta.21

### Minor Changes

- Include lat/lng fields and add GB country code

## 0.1.0-beta.20

### Minor Changes

- Add ES country code

## 0.1.0-beta.19

### Minor Changes

- Fix duplicate dropdowns when switching countries.

## 0.1.0-beta.18

### Minor Changes

- Add CH, LU and FR country codes.

## 0.1.0-beta.17

### Minor Changes

- Add DK and AT country codes.

## 0.0.2-beta.16

### Patch Changes

- Added destroy() method to properly clean up DOM/event listeners, preventing duplicate instances for example when switching countries. Added separate CSS file export as alternative to auto injected styles. Added comma between street and house number to fix bug when editing additions within the input.

## 0.0.2-beta.15

### Patch Changes

- Improve UI and formatting of suggestions.

## 0.0.2-beta.14

### Patch Changes

- Add infinite scrolling

## 0.0.2-beta.13

### Patch Changes

- Allow changing input after a complete address.

## 0.0.2-beta.12

### Patch Changes

- Add `value` to `onStateChange` callback. Also only include `country` search param in API call if a proxy is used.

## 0.0.2-beta.11

### Patch Changes

- Improve styling and responsiveness on smaller viewports

## 0.0.2-beta.10

### Patch Changes

- Improve address selection logic and formatting.

## 0.0.2-beta.9

### Patch Changes

- Add fuzzy matching, improve consistency in API calls and responsiveness on mobile.

## 0.0.2-beta.8

### Patch Changes

- Support proxy via custom apiUrl and fix minor JS and React bugs

## 0.0.2-beta.7

### Patch Changes

- Implemented retrying for network errors and added a "Load more" button.

## 0.0.2-beta.6

### Patch Changes

- Reduce default debouce duration and make it configurable. Also improve jsdocs of types and functions for better dev experience.

## 0.0.2-beta.5

### Patch Changes

- Provide a fully-functional dropdown by default for infer-js and infer-react.

## 0.0.2-beta.4

### Patch Changes

- Fix tsup configuration.

## 0.0.2-beta.3

### Patch Changes

- Added tests and better keyboard navigation.

## 0.0.2-beta.2

### Patch Changes

- Update metadata, keywords and build config.

## 0.0.2-beta.1

### Patch Changes

- Fix CDN links and build config.
- 100b83c: Update README and build config for CDN support.

## 0.0.2-beta.0

### Patch Changes

- Initial beta release
