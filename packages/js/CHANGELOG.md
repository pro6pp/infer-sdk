# @pro6pp/infer-js

## 0.1.0-beta.39

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.34

## 0.1.0-beta.38

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.33

## 0.1.0-beta.37

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.32

## 0.1.0-beta.36

### Patch Changes

- Show the arrow on every suggestion that still needs a next step, also when the API sends the text to select with it.
- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.31

## 0.1.0-beta.35

### Minor Changes

- 2a72975: Remove the point-of-interest support, which the API does not serve: the `types` and `onPlaceSelect` options, the `places` and `selectedPlace` state, the `place` stage, `setPlace()` and the place exports.

### Patch Changes

- Updated dependencies [2a72975]
  - @pro6pp/infer-core@0.1.0-beta.30

## 0.1.0-beta.34

### Patch Changes

- e7b0840: Line up the clear button and dropdown with the input inside a `wrapper` element, wherever the input sits in it.
- Updated dependencies [e7b0840]
  - @pro6pp/infer-core@0.1.0-beta.29

## 0.1.0-beta.33

### Minor Changes

- fbc2b59: Add a `wrapper` option to use an existing element around the input as the wrapper.

## 0.1.0-beta.32

### Patch Changes

- baa5928: Show `loadingText` as plain text instead of rendering markup in it.

## 0.1.0-beta.31

### Minor Changes

- Add IT country code
- Allow translations for search status and the clear button.

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.28

## 0.1.0-beta.30

### Minor Changes

- `placeholder` works on an existing input, plus the core fixes and corrected docs.

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.27

## 0.1.0-beta.29

### Minor Changes

- Fix require('@pro6pp/infer-js') failing with MODULE_NOT_FOUND.

## 0.1.0-beta.28

### Minor Changes

- Document SDK options in README.

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.26

## 0.1.0-beta.27

### Minor Changes

- Update README with default style classes.

## 0.1.0-beta.26

### Minor Changes

- Improve Places suggestion rendering

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.25

## 0.1.0-beta.25

### Minor Changes

- Add support for place of interest suggestions.

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.24

## 0.1.0-beta.24

### Minor Changes

- c619441: Visualize close (fuzzy) matches: suggestions tagged exact=false render with the shared characters highlighted (longest common subsequence, accent-folded) and a `pro6pp-item--fuzzy` class with an italic default style.

### Patch Changes

- Updated dependencies [c619441]
  - @pro6pp/infer-core@0.1.0-beta.23

## 0.1.0-beta.23

### Patch Changes

- f08e222: Highlight the contiguous matched substring in suggestion labels, accent-insensitively, matching the API's infix matching.
- Updated dependencies [f08e222]
  - @pro6pp/infer-core@0.1.0-beta.22

## 0.1.0-beta.22

### Minor Changes

- Include lat/lng fields and add GB country code

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.21

## 0.1.0-beta.21

### Minor Changes

- Add ES country code

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.20

## 0.1.0-beta.20

### Minor Changes

- Fix duplicate dropdowns when switching countries.

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.19

## 0.1.0-beta.19

### Minor Changes

- Add CH, LU and FR country codes.

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.18

## 0.1.0-beta.18

### Minor Changes

- Add DK and AT country codes.

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.1.0-beta.17

## 0.0.2-beta.17

### Patch Changes

- Added destroy() method to properly clean up DOM/event listeners, preventing duplicate instances for example when switching countries. Added separate CSS file export as alternative to auto injected styles. Added comma between street and house number to fix bug when editing additions within the input.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.16

## 0.0.2-beta.16

### Patch Changes

- Improve UI and formatting of suggestions.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.15

## 0.0.2-beta.15

### Patch Changes

- Add infinite scrolling
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.14

## 0.0.2-beta.14

### Patch Changes

- Allow changing input after a complete address.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.13

## 0.0.2-beta.13

### Patch Changes

- Add `value` to `onStateChange` callback. Also only include `country` search param in API call if a proxy is used.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.12

## 0.0.2-beta.12

### Patch Changes

- Improve styling and responsiveness on smaller viewports
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.11

## 0.0.2-beta.11

### Patch Changes

- Improve address selection logic and formatting.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.10

## 0.0.2-beta.10

### Patch Changes

- Add fuzzy matching, improve consistency in API calls and responsiveness on mobile.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.9

## 0.0.2-beta.9

### Patch Changes

- Fix tsup file name

## 0.0.2-beta.8

### Patch Changes

- Support proxy via custom apiUrl and fix minor JS and React bugs
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.8

## 0.0.2-beta.7

### Patch Changes

- Implemented retrying for network errors and added a "Load more" button.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.7

## 0.0.2-beta.6

### Patch Changes

- Reduce default debouce duration and make it configurable. Also improve jsdocs of types and functions for better dev experience.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.6

## 0.0.2-beta.5

### Patch Changes

- Provide a fully-functional dropdown by default for infer-js and infer-react.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.5

## 0.0.2-beta.4

### Patch Changes

- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.4

## 0.0.2-beta.3

### Patch Changes

- Added tests and better keyboard navigation.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.3

## 0.0.2-beta.2

### Patch Changes

- Update metadata, keywords and build config.
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.2

## 0.0.2-beta.1

### Patch Changes

- Fix CDN links and build config.
- 100b83c: Update README and build config for CDN support.
- Updated dependencies
- Updated dependencies [100b83c]
  - @pro6pp/infer-core@0.0.2-beta.1

## 0.0.2-beta.0

### Patch Changes

- Initial beta release
- Updated dependencies
  - @pro6pp/infer-core@0.0.2-beta.0
