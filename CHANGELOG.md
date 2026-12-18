# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [2.3.0](https://github.com/getsoren/react-utils/compare/2.2.0...2.3.0) (2026-12-18)


### Features

* **capitalizeWords:** add a keepWordsWithDigits option to leave codes as written ([107d154](https://github.com/getsoren/react-utils/commit/107d154ca305b5ccc660829cb428eca52683367f))

## [2.2.0](https://github.com/getsoren/react-utils/compare/2.1.0...2.2.0) (2026-12-18)


### Features

* **capitalizeWords:** add a separators option to capitalize words joined by other signs ([efcbe1a](https://github.com/getsoren/react-utils/commit/efcbe1a9728adea8fede157fdc5f4d1e2ea94e5a))

## [2.1.0](https://github.com/getsoren/react-utils/compare/2.0.0...2.1.0) (2026-12-16)


### Features

* add isOnlyGpsCoordinates and mayHoldGpsCoordinates to spot typed coordinates ([ee8f079](https://github.com/getsoren/react-utils/commit/ee8f0794b97f4781cc159de6019c346c5cbbb347))

## [2.0.0](https://github.com/getsoren/react-utils/compare/1.42.1...2.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* toReadableName is replaced by capitalizeName, and upperFirst by
capitalizeFirstLetter.

### Features

* name the string helpers after what they capitalize ([e68f770](https://github.com/getsoren/react-utils/commit/e68f770c5a0b7b603ec6dfda3bb5944622d8deff))

## [1.42.1](https://github.com/getsoren/react-utils/compare/1.42.0...1.42.1) (2026-12-16)


### Bug Fixes

* **parseGpsCoordinates:** refuse minutes and seconds that run over, read decimal commas ([eb0c3f5](https://github.com/getsoren/react-utils/commit/eb0c3f5683012597c85a6b52e502e1529d0cd6e3))

## [1.42.0](https://github.com/getsoren/react-utils/compare/1.41.0...1.42.0) (2026-12-16)


### Features

* add parseCoordinates to read typed GPS coordinates ([be85b63](https://github.com/getsoren/react-utils/commit/be85b6315ae3d4f5714a8356794cba64444fdd83))

## [1.41.0](https://github.com/getsoren/react-utils/compare/1.40.1...1.41.0) (2026-12-04)


### Features

* **useScrollIntoView:** scroll an element into view once a condition holds ([d7e4b7a](https://github.com/getsoren/react-utils/commit/d7e4b7a09aa423b81ec736433f95003925e65fe2))

## [1.40.1](https://github.com/getsoren/react-utils/compare/1.40.0...1.40.1) (2026-12-03)


### Bug Fixes

* **useDebounce:** read the latest onDebounce callback ([eb3e797](https://github.com/getsoren/react-utils/commit/eb3e797b53439eb0e772247d1676df4c7012eb54))

## [1.40.0](https://github.com/getsoren/react-utils/compare/1.39.0...1.40.0) (2026-11-20)


### Features

* add roundToHundredths, toReadableName and file helpers ([efa9f44](https://github.com/getsoren/react-utils/commit/efa9f44b01e4d260a57af75b1da97926ca254716))

## [1.39.0](https://github.com/getsoren/react-utils/compare/1.38.0...1.39.0) (2026-11-20)


### Features

* add scrollParentOf, scrollToMiddle and revealBelow ([113c378](https://github.com/getsoren/react-utils/commit/113c37888c06a2e3aad44c14b544e9b43a2dda6c))

## [1.38.0](https://github.com/getsoren/react-utils/compare/1.37.0...1.38.0) (2026-11-14)


### Features

* add toDecimalInput, formatDecimal and getDecimalSeparator ([05b2df6](https://github.com/getsoren/react-utils/commit/05b2df601316b882148bc5c5cc4ddc05581e3ec0))

## [1.37.0](https://github.com/getsoren/react-utils/compare/1.36.0...1.37.0) (2026-11-13)


### Features

* add useHasCamera hook to detect camera availability on touch devices ([00893dd](https://github.com/getsoren/react-utils/commit/00893dd4f5d3dde08759ba1e36915afcdec2e893))

## [1.36.0](https://github.com/getsoren/react-utils/compare/1.35.0...1.36.0) (2026-11-03)


### Features

* add normalizeSearch and getMimeType utils ([bb048e8](https://github.com/getsoren/react-utils/commit/bb048e898839210f58a82221c36359f76c35a833))

## [1.35.0](https://github.com/getsoren/react-utils/compare/1.34.3...1.35.0) (2026-10-27)


### Features

* add upperFirst utility function and refactor capitalize functions to use it ([d8868db](https://github.com/getsoren/react-utils/commit/d8868db96d4e4e0ceaba9b5e927fd3ab91882f17))

## [1.34.3](https://github.com/getsoren/react-utils/compare/1.34.2...1.34.3) (2026-09-30)

## [1.34.2](https://github.com/getsoren/react-utils/compare/1.34.1...1.34.2) (2026-09-30)

## [1.34.1](https://github.com/getsoren/react-utils/compare/1.34.0...1.34.1) (2026-09-15)

## [1.34.0](https://github.com/getsoren/react-utils/compare/1.33.0...1.34.0) (2026-09-02)


### Features

* **storage:** improve functional updates to read current storage value ([69e21c8](https://github.com/getsoren/react-utils/commit/69e21c8b6efc8ec8482ec4b837dbbe6f254152f1))

## [1.33.0](https://github.com/getsoren/react-utils/compare/1.32.1...1.33.0) (2026-08-04)


### Features

* add capitalizeAddress ([9667869](https://github.com/getsoren/react-utils/commit/9667869c52a0ee5e028501307aa884716b0797f7))

## [1.32.1](https://github.com/getsoren/react-utils/compare/1.32.0...1.32.1) (2026-07-27)


### Bug Fixes

* **phoneNumberAdapter:** nullish input, free-text passthrough, no silent truncation, correct international prefix ([180e4c0](https://github.com/getsoren/react-utils/commit/180e4c097c2e9200eb376d5f1526c17b0a8cfa88))

## [1.32.0](https://github.com/getsoren/react-utils/compare/1.31.0...1.32.0) (2026-07-27)


### Features

* add useSessionStorage ([c53066b](https://github.com/getsoren/react-utils/commit/c53066b08763f5111c299cf2add1f70732c379b5))

## [1.31.0](https://github.com/getsoren/react-utils/compare/1.30.0...1.31.0) (2026-07-27)


### Features

* add use useSessionStorage ([30efed7](https://github.com/getsoren/react-utils/commit/30efed765ffe35a1dcdd7046cbd6e62151f3d546))
* add useSessionStorage ([44babae](https://github.com/getsoren/react-utils/commit/44babaeadb3efdb5698c33630f6b1d9d3c06686e))
* add useSessionStorage ([7f62e7f](https://github.com/getsoren/react-utils/commit/7f62e7f712bb091f01220cd6f8aed2298a060cf3))

# [Versions](https://github.com/Tracktor/react-utils/releases)

## v1.30.0

### Feat
- Enhance getInitials function to handle null, undefined, and empty string inputs
