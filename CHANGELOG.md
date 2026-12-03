# Changelog

## [2.0.1](///compare/v2.0.0...v2.0.1) (2026-12-03)

### Bug Fixes

* decode html entities correctly cb2dcf2

## [2.0.0](///compare/v1.2.0...v2.0.0) (2026-11-25)

### Features

* add kirby 6 compatibility, move to vue 3 a8fab99
* upgrade frontend, add linting 5287806

## [1.2.0](///compare/v1.1.1...v1.2.0) (2026-09-15)

### Features

* add lang hint in the panel view, link to lang page 6f1f951

### Bug Fixes

* normalize arguments $lang and $pageId 6c494c3
* possible fatal error in database check 230d850
* resolve guest name in enabled callback 8509ffb
* resolve page id from url or body depending on request 4e0c0a3

## [1.1.1](///compare/v1.1.0...v1.1.1) (2026-06-11)

### Bug Fixes

* Marker styles 0620816

## [1.1.0](///compare/v1.0.1...v1.1.0) (2026-06-10)

### Features

* add comment id as list icon 348fd5a
* add deep linking to comments c641a5e
* add optional section d8736fe
* add panel area 9ee9342
* add panel docs 61825d8
* section on site fa2d0aa
* sort by page title, group by parent 5017cf6
* update area a8b8c55
* update dependencies f802305

### Bug Fixes

* add $page as param to enabled option 0d582f5
* add current page to enabled option method 6c2a7a3
* add cursor pointer 783b1e9
* focus the textarea when creating a new marker e58edfa
* move bubble styles to index.css 6f07c24
* open drawer on click on title 7a58e16
* page id 3dddb53
* rework comment drawer ui 7590549
* send modified vars to next 223bc34
* update translations, add one for a single reply 19677b1
* use count in translation d4726b8
* use language aware timestamps 5ad77da

## [1.0.1](///compare/v1.0.0...v1.0.1) (2025-07-08)

### Features

* add allow draft pages option 351471e
* add major version check 02d3690

### Bug Fixes

* add token to fetch universally (if set) 9c33fdd
* check for valid draft token 091a135
* check for verified token with kirby 4 too dec2d34
* remove draft page access docs 7e71ee9
* remove draftaccess option 98148a0
* show ui only if comments fetch goes through a5188f0
* use default minification b9ce0f6

## [1.0.0](///compare/v1.0.0-beta.7...v1.0.0) (2025-07-05)

## [1.0.0-beta.7](///compare/v1.0.0-beta.6...v1.0.0-beta.7) (2025-07-05)

### Bug Fixes

* use autoloader for classes 7464553

## [1.0.0-beta.6](///compare/v1.0.0-beta.5...v1.0.0-beta.6) (2025-07-02)

### Features

* add screenshot c3ef6f3

## [1.0.0-beta.5](///compare/v1.0.0-beta.4...v1.0.0-beta.5) (2025-06-30)

### Bug Fixes

* decode html entities cf00460
* make sure to add a guest name before replying or commenting 763c904

## [1.0.0-beta.4](///compare/v1.0.0-beta.3...v1.0.0-beta.4) (2025-06-30)

### Features

* add aria labels to improve voice over 63fc81d
* improve reply voiceover 93e294e

### Bug Fixes

* cleanup icons f956a34
* date display 9a4ad00
* header button focus styles 26ebb19
* hide reply button on solved 545a094
* improve context menu voiceover a6c514a
* outline on comment header a9c2d37
* pulse marker 8ec0bd5
* skip focus if panel closed ee23bde
* switch icons, little style fixes 958f0d1
* use dialog element for panel f3dff13

## [1.0.0-beta.3](///compare/v1.0.0-beta.2...v1.0.0-beta.3) (2025-06-22)

### Features

*  dark theme e34269f
* add dark theme 5255d64
* add theme option 51e3b67
* add theming docs 2d74d63
* better shadows, rename theme light to default 90e6e6c
* refactor css custom properties 6daf0de
* refactor css custom properties f6ffb0b

### Bug Fixes

* frosted glass style 8807e3d
* Plugin name in paradocs 62ac94b
* remove cursor property, don’t set to auto 7cf72c2

## [1.0.0-beta.2](///compare/v1.0.0-beta.1...v1.0.0-beta.2) (2025-06-21)

### Bug Fixes

* handle $page variable in hook 113f77d
* installer name 77c9e18
* update types b79d7b6
* use unified api base with language included 109d850

## [1.0.0-beta.1](///compare/v1.0.0-beta.0...v1.0.0-beta.1) (2025-06-21)

## 1.0.0-beta.0 (2025-06-21)
