# eslint-plugin-markdown-preferences

## 0.44.1

### Patch Changes

- [#343](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/343) [`37637ad`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/37637adcc158caaf772abf92a694f7b33059f4be) Thanks [@tlq5l](https://github.com/tlq5l)! - fix(thematic-break-character-style): insert a blank line before the break when fixing to `---` right after a paragraph, so it stays a thematic break instead of becoming a setext heading underline (skipped inside list items, where a blank line would make the list loose)

## 0.44.0

### Minor Changes

- [#344](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/344) [`1115ee2`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/1115ee2b5bbc7f6487a2207281bd5d5bc43a229f) Thanks [@dblock](https://github.com/dblock)! - Add support for [`@eslint/markdown`](https://github.com/eslint/markdown) v9 and raise the Node.js 22 floor to `^22.13.0` to match it.

## 0.43.0

### Minor Changes

- [#329](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/329) [`b4a2a68`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/b4a2a68a6059fdf691a8a5867d70cbdc718ec8e6) Thanks [@Shriraj1901](https://github.com/Shriraj1901)! - feat([`markdown-preferences/no-laziness-blockquotes`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-laziness-blockquotes.html)): add `autofix` option to automatically add the missing `>` markers to lazy lines

## 0.42.0

### Minor Changes

- [#302](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/302) [`155aeab`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/155aeab579919db4f52839a2e0ca5ddd7fcac35b) Thanks [@ota-meshi](https://github.com/ota-meshi)! - Add the `ignoreUrlPatterns` option to [`markdown-preferences/prefer-link-reference-definitions`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html) for excluding matching link and image URLs.

- [#301](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/301) [`07e46a3`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/07e46a3ccfa56f512109f67ada904ad740391662) Thanks [@ota-meshi](https://github.com/ota-meshi)! - Add regular expression word patterns to [`markdown-preferences/prefer-linked-words`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-linked-words.html) and [`markdown-preferences/prefer-inline-code-words`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-inline-code-words.html).

### Patch Changes

- [#299](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/299) [`f1add13`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/f1add13cfc71e322d1b1ce59705ceafde29afaec) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/prefer-link-reference-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html)): avoid case-insensitive reference identifier collisions

## 0.41.1

### Patch Changes

- [#267](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/267) [`0feded9`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/0feded9665654c6cd5c4cd72c3786740e3781ce8) Thanks [@andreww2012](https://github.com/andreww2012)! - fix: ensure all custom container characters are properly handled

## 0.41.0

### Minor Changes

- [#277](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/277) [`3add30f`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3add30f07464ec07c57bd59bbb58bb396246ae35) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add support for [`@eslint/markdown`](https://github.com/eslint/markdown) v8

- [#279](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/279) [`7c1f2ce`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7c1f2ce06caae5f215d3132a9f477d4b6d6870a2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add meta.languages to rules

## 0.40.3

### Patch Changes

- [#253](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/253) [`f11a2d5`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/f11a2d597161d8b9d627533e63b44c7405fa4455) Thanks [@renovate](https://github.com/apps/renovate)! - fix: improved type compatibility with ESLint v10

## 0.40.2

### Patch Changes

- [#235](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/235) [`4450217`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/44502172db30710df52bcd1a572588f57e26a14c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix([`markdown-preferences/no-heading-trailing-punctuation`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-heading-trailing-punctuation.html)): correctly handle headings ending with inline code, images, and other non-text content

- [#236](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/236) [`2fec2b5`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/2fec2b551930890241b4b45f688d33f62711e930) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix([`markdown-preferences/no-trailing-spaces`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-trailing-spaces.html)): report trailing spaces before non-empty lines

## 0.40.1

### Patch Changes

- [#228](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/228) [`4fcfb74`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/4fcfb74f4de48c53dc8c7e99eefda54047f5b9b4) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - fix([markdown-preferences/heading-casing](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/heading-casing.html)): prevent crash when heading contains sub-phrase from preserved words list

## 0.40.0

### Minor Changes

- [#224](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/224) [`5796931`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/57969315da3f8c5c94d3bfea95f8abe50546acf3) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - feat: add [`markdown-preferences/max-len`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/max-len.html) rule

## 0.39.0

### Minor Changes

- [#222](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/222) [`24995eb`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/24995ebe94f8e581b31d40e51ce46f1ecbcd8ce7) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - feat([`markdown-preferences/ordered-list-marker-sequence`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/ordered-list-marker-sequence.html)): add `increment` option to enforce either sequential numbering or using `1.` for all items

## 0.38.0

### Minor Changes

- [#215](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/215) [`82e0c36`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/82e0c36a269a77719906b6a1cac454e9f4ec193d) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-heading-trailing-punctuation`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-heading-trailing-punctuation.html) rule

## 0.37.0

### Minor Changes

- [#212](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/212) [`8a239f8`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/8a239f84a54f26c11117df699f03a383a32b5778) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-tabs`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-tabs.html) rule

## 0.36.3

### Patch Changes

- [#208](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/208) [`d6f38bc`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/d6f38bcdbb6678137d29ead88fdd0c9b793e277a) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/prefer-link-reference-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html)): improve fixers to avoid adding duplicate definitions

- [#197](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/197) [`7a4ae78`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7a4ae78205f36bf24d9c2b6b4fc5338fb4cf1f5c) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/sort-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/sort-definitions.html)): remove unnecessary 'alphabetical' property from option schema

## 0.36.2

### Patch Changes

- [#175](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/175) [`38637c7`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/38637c747379136942cf55cfd0a0d96844ed3880) Thanks [@andreww2012](https://github.com/andreww2012)! - fix: disallow extra properties in rule options

## 0.36.1

### Patch Changes

- [#184](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/184) [`b1acf87`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/b1acf87b90a7c77700e4e57a3bc0f07b7c117c50) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/padding-line-between-blocks](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/padding-line-between-blocks.html)): false negatives for disable-next-line directive with tags

## 0.36.0

### Minor Changes

- [#177](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/177) [`c5f062f`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c5f062f9fb6e711e41ba806892f5019b2888ad03) Thanks [@ota-meshi](https://github.com/ota-meshi)! - Refactor to use the API provided by [`@eslint/markdown`](https://github.com/eslint/markdown) (`@eslint/plugin-kit`>=0.4) instead of own logic.

- [#177](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/177) [`c5f062f`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c5f062f9fb6e711e41ba806892f5019b2888ad03) Thanks [@ota-meshi](https://github.com/ota-meshi)! - BREAKING!: drop support for [`@eslint/markdown`](https://github.com/eslint/markdown)<7.4.0 (Now only supports [`@eslint/markdown`](https://github.com/eslint/markdown)>=7.4.0)

- [#182](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/182) [`85af47b`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/85af47bfde5f02ee68c786a0f24c1b9ec8fa52fa) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/padding-line-between-blocks](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/padding-line-between-blocks.html)): ignore padding following the disable-next-line directive

### Patch Changes

- [#180](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/180) [`24888a3`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/24888a32545b958bc3626208a3a3218680ddd05f) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/heading-casing](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/heading-casing.html)): false positives for "I"

- [#180](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/180) [`24888a3`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/24888a32545b958bc3626208a3a3218680ddd05f) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/table-header-casing](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-header-casing.html)): false positives for "I"

- [#179](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/179) [`ac45ff3`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/ac45ff357cac2d1c6674be0041d1d12a09c82979) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/prefer-link-reference-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html)): wrong autofix for images

## 0.35.0

### Minor Changes

- [#170](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/170) [`20ecb71`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/20ecb71dcd8ad4c52c5ff845de00bdd5edf99683) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/sort-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/sort-definitions.html)): improve to calculate the minimum edit distance for sorting and report the optimal sorting direction

## 0.34.2

### Patch Changes

- [#167](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/167) [`6c30087`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/6c30087a145b12a712f17cfbc674578ad2ac5197) Thanks [@ota-meshi](https://github.com/ota-meshi)! - chore: use trusted publisher (take2)

## 0.34.1

### Patch Changes

- [#165](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/165) [`3b4c4fc`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3b4c4fc6d3461b0f49455aa4207897891d314c03) Thanks [@ota-meshi](https://github.com/ota-meshi)! - use trusted publisher

## 0.34.0

### Minor Changes

- [#162](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/162) [`2ca2d91`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/2ca2d911468055ab252edb4f3c50199f9494890e) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/padded-custom-containers](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/padded-custom-containers.html)): add `overrides` option

## 0.33.0

### Minor Changes

- [#159](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/159) [`6ff057d`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/6ff057dcdc00f9595dfd0deb9499a378725197d9) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/table-pipe-alignment](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-alignment.html)): improve alignment calculation for `column: "minimum"`

## 0.32.0

### Minor Changes

- [#157](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/157) [`0148afd`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/0148afd9368c93d77d714c731904dc33808b690b) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/table-pipe-alignment](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-alignment.html)): change default `delimiterMinLength` option to `3`

- [#157](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/157) [`0148afd`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/0148afd9368c93d77d714c731904dc33808b690b) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/table-pipe-alignment](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-alignment.html)): add `delimiterMinLength` option

## 0.31.0

### Minor Changes

- [#154](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/154) [`7a5f937`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7a5f937d5f9a5fd4a7382b2a6723c29ebe2b77b3) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat(standard-config): add code-fence-spacing rule and custom-container-marker-spacing rule

## 0.30.0

### Minor Changes

- [#152](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/152) [`67757bd`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/67757bd707c658a8a3732a7300b27f76799e63fa) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/code-fence-spacing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/code-fence-spacing.html) rule

- [#152](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/152) [`67757bd`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/67757bd707c658a8a3732a7300b27f76799e63fa) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/custom-container-marker-spacing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/custom-container-marker-spacing.html) rule

## 0.29.1

### Patch Changes

- [#150](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/150) [`bb9cb0e`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/bb9cb0e89eb63c490ede7b00d6510dd35ba2f424) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/table-pipe-alignment](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-alignment.html)): conflict autofix with [markdown-preferences/table-pipe-spacing](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-spacing.html) rule

## 0.29.0

### Minor Changes

- [#146](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/146) [`40ccad8`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/40ccad88986f4729e2adcf0b24a54be78150cb2c) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/padded-custom-containers`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/padded-custom-containers.html) rule

### Patch Changes

- [#147](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/147) [`aee9eaa`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/aee9eaab70c0360bc4f36822b830f3978624c3c2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/no-implicit-block-closing](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-implicit-block-closing.html)): wrong autofix for nested same length opening custom containers

## 0.28.0

### Minor Changes

- [#145](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/145) [`58b34b3`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/58b34b317f4b120042f80883ff861fb4b7053fae) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/no-multi-spaces](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-multi-spaces.html)): improve to verify opening fenced code block, opening custom container, math blocks, and inline math

- [#143](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/143) [`158961f`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/158961f2b9492a1f65da10fe7908692293e79812) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-implicit-block-closing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-implicit-block-closing.html) rule

## 0.27.0

### Minor Changes

- [#140](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/140) [`977f59a`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/977f59afcc01ebe54b6a1c9aaf491d0692019e30) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add support for math syntax

- [#135](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/135) [`2a3411d`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/2a3411dd4ab4dc0d8fd6d319ba443a93183b99f1) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add support for custom container syntax

- [#141](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/141) [`56b68a7`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/56b68a75e6dc0a819c001d4cfe2cf09c317a1eb3) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add support for import code snippet syntax

## 0.26.1

### Patch Changes

- [#132](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/132) [`f0ed7cb`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/f0ed7cb775eadd6f31d136490daef6932edc72a3) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/definitions-last](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/definitions-last.html)): incorrect fixer for footnote definitions in blockquote

## 0.26.0

### Minor Changes

- [#128](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/128) [`16e1ba5`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/16e1ba5c6cddebdcaae0803f0f11c35657189c84) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/table-pipe-alignment](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-alignment.html)): improve handling of spaces around pipes in tables

- [#130](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/130) [`2cd7f14`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/2cd7f140342e35957cebe28b5be2ede09eeb0c17) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/definitions-last](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/definitions-last.html)): Add option to place definitions at the end of the document or section

## 0.25.0

### Minor Changes

- [#125](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/125) [`9968ad5`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/9968ad59312185a21d5d9ea6778b74914e9637ca) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/no-multi-spaces](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-multi-spaces.html)): improve handling of table delimiter rows

- [#123](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/123) [`bbda64e`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/bbda64ee3267b2a00ced04e16865927b0caf6907) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/table-leading-trailing-pipes`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-leading-trailing-pipes.html) rule

- [#125](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/125) [`9968ad5`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/9968ad59312185a21d5d9ea6778b74914e9637ca) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/table-pipe-alignment`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-alignment.html) rule

- [#126](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/126) [`3ccf0bb`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3ccf0bb56dac64692c8c9748c0d089ae4b01dba5) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/table-pipe-spacing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-pipe-spacing.html) rule

## 0.24.0

### Minor Changes

- [#118](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/118) [`b721492`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/b721492f13e67bea509dbf06e019e1da1d2e91bf) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/indent`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/indent.html) rule

- [#120](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/120) [`8ecd8e7`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/8ecd8e75fe0ac741b6a8515df7c7948b5369765b) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/no-multi-spaces](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-multi-spaces.html)): drop the check for multiple spaces around list markers, except for the space between a list marker and a task list marker.
  (this will be handled by the new indent rule.)

## 0.23.0

### Minor Changes

- [#115](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/115) [`96983c5`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/96983c5fcf58071ebc7a82a84b7f012cc94e5181) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/link-paren-newline`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/link-paren-newline.html) rule

- [#112](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/112) [`ddacf48`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/ddacf488bdbc19d6607154385b8c1e346483adda) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/link-paren-spacing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/link-paren-spacing.html) rule

## 0.22.0

### Minor Changes

- [#106](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/106) [`3b68b06`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3b68b06eb47522e98496c6be4c30d9ff33c173d2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/link-bracket-newline`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/link-bracket-newline.html) rule

- [#104](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/104) [`c7d9e1a`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c7d9e1a9767f11e41e383bbf803dfb63bfad368a) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/link-bracket-spacing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/link-bracket-spacing.html) rule

- [#109](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/109) [`3d339c1`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3d339c1c7979c36218c78fe85e3e5ca1a039f483) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/link-destination-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/link-destination-style.html) rule

- [#108](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/108) [`256b174`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/256b174582c18ffa216ede4b7b718c0a4be31fad) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/link-title-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/link-title-style.html) rule

## 0.21.0

### Minor Changes

- [#102](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/102) [`b48be1c`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/b48be1c3c0c4ef3295866ed84e330322ddca32b2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/padding-line-between-blocks](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/padding-line-between-blocks.html)): improve default options available

- [#99](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/99) [`381bcba`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/381bcbaea590a37cdcac51bbf504afdea5c0d969) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-multi-spaces`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-multi-spaces.html) rule

- [#99](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/99) [`381bcba`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/381bcbaea590a37cdcac51bbf504afdea5c0d969) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([`markdown-preferences/no-trailing-spaces`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-trailing-spaces.html)): improve to check for hard line breaks

- [#101](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/101) [`27c651b`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/27c651b97191e8338fbd89fa8de31db6755d3c40) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add standard config

## 0.20.0

### Minor Changes

- [#98](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/98) [`c6b4ff4`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c6b4ff441b4978248a5504a34ae0ffcb1c1fe6f5) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/code-fence-length`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/code-fence-length.html) rule

- [#96](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/96) [`3c0ccf3`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3c0ccf309a7efdea793a81875becfca2f582797e) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/code-fence-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/code-fence-style.html) rule

## 0.19.0

### Minor Changes

- [#91](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/91) [`f3a3c78`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/f3a3c78b9e8be9df880db53021902caf01bd381a) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/emphasis-delimiters-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/emphasis-delimiters-style.html) rule

- [#94](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/94) [`afaba32`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/afaba32ebee968c73b5249438311207068fcbc9e) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/strikethrough-delimiters-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/strikethrough-delimiters-style.html) rule

### Patch Changes

- [#95](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/95) [`7d6273a`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7d6273ad51b70c15d57be7adb2d0544d5c012844) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/sort-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/sort-definitions.html)): incorrect grouping

## 0.18.0

### Minor Changes

- [#83](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/83) [`f90d8d4`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/f90d8d45d4429e8d04e29ad943233151d3243d4e) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/bullet-list-marker-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/bullet-list-marker-style.html) rule

- [#88](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/88) [`4722315`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/47223156087be342d7d7b681c2c049669f448f0b) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: refactor [`markdown-preferences/atx-heading-closing-sequence-length`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/atx-heading-closing-sequence-length.html)

- [#86](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/86) [`b870e7b`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/b870e7b337d30162198ccd12b2a7480d544abfe4) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/level1-heading-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/level1-heading-style.html) rule

- [#86](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/86) [`b870e7b`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/b870e7b337d30162198ccd12b2a7480d544abfe4) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/level2-heading-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/level2-heading-style.html) rule

- [#85](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/85) [`f8ef87f`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/f8ef87f2d846bbc3ed67de9b8aa24b69267be04b) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/ordered-list-marker-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/ordered-list-marker-style.html) rule

- [#87](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/87) [`c975fbe`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c975fbeae5f7d564ea4117f21446b2088a6939f2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - BREAKING: rename `markdown-preferences/atx-headings-closing-sequence-length` rule to [`markdown-preferences/atx-heading-closing-sequence-length`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/atx-heading-closing-sequence-length.html)

- [#87](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/87) [`c975fbe`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c975fbeae5f7d564ea4117f21446b2088a6939f2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - BREAKING: rename `markdown-preferences/atx-headings-closing-sequence` rule to [`markdown-preferences/atx-heading-closing-sequence`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/atx-heading-closing-sequence.html)

## 0.17.0

### Minor Changes

- [#75](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/75) [`0a33fa5`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/0a33fa5bf221d608cb35a2c3e963d6c6b0ee775a) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/setext-heading-underline-length`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/setext-heading-underline-length.html) rule

- [#76](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/76) [`fb6260e`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/fb6260e512e7fa885fd11d2318215fecfc1e1915) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/thematic-break-character-style`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/thematic-break-character-style.html) rule

- [#80](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/80) [`cf8747b`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/cf8747b6ee4bba3019f0c332ab83b5819fe529ba) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/thematic-break-length`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/thematic-break-length.html) rule

- [#82](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/82) [`c303233`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c3032335f7544bf6ae69f2a55373ef984e60f524) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/thematic-break-sequence-pattern`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/thematic-break-sequence-pattern.html) rule

## 0.16.0

### Minor Changes

- [#73](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/73) [`0bb6e12`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/0bb6e1255721237224085496fa34f98fcec194b6) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/padding-line-between-blocks`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/padding-line-between-blocks.html) rule

## 0.15.0

### Minor Changes

- [#68](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/68) [`7053d9f`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7053d9fccb40cede1546bd8a00b16f64c0e9a4b6) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/blockquote-marker-alignment`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/blockquote-marker-alignment.html) rule

- [#65](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/65) [`9108f4e`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/9108f4e42fc6273f3289ed627d212fd63895ff86) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/list-marker-alignment`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/list-marker-alignment.html) rule

## 0.14.0

### Minor Changes

- [#63](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/63) [`3b15301`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3b153017fdef8b54aea4e9e537d6ddc531e565b4) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: change default for `ignorePatterns` option in [`markdown-preferences/heading-casing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/heading-casing.html) rule

- [#63](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/63) [`3b15301`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/3b153017fdef8b54aea4e9e537d6ddc531e565b4) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/table-header-casing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/table-header-casing.html) rule

## 0.13.0

### Minor Changes

- [#59](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/59) [`5eaa0a2`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/5eaa0a21e477dc67b0d0965328cf77cd62afc74e) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/atx-headings-closing-sequence-length`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/atx-heading-closing-sequence-length.html) rule

- [#57](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/57) [`c89c913`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c89c91376ac2639a9beb66289566f2d0c22debb5) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/atx-headings-closing-sequence`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/atx-heading-closing-sequence.html) rule

- [#60](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/60) [`835ef52`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/835ef520602b42983b1e4eac3fa9e4a6b0c3037f) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/emoji-notation`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/emoji-notation.html) rule

## 0.12.0

### Minor Changes

- [#54](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/54) [`d14e037`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/d14e037b579cd896d30069a39935bf4428a64842) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/ordered-list-marker-sequence`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/ordered-list-marker-sequence.html) rule

- [#56](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/56) [`859a403`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/859a403eea78356ec9f4252a22e9eec35c5f23b9) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/ordered-list-marker-start`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/ordered-list-marker-start.html) rule

## 0.11.0

### Minor Changes

- [#46](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/46) [`ac22a4b`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/ac22a4b79a9895660aaffa6e7c2d54132c1792a1) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/prefer-autolinks`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-autolinks.html) rule

- [#49](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/49) [`11ff302`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/11ff3028e5b6d6afea2d9d32cdad43c64155d0ff) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/prefer-fenced-code-blocks`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-fenced-code-blocks.html) rule

- [#47](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/47) [`8e93df7`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/8e93df7bf3722a3535619ed54a90eaa50d23150d) Thanks [@ota-meshi](https://github.com/ota-meshi)! - **BREAKING!**: change recommended config

## 0.10.0

### Minor Changes

- [#45](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/45) [`1ef06b9`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/1ef06b9bf91e1e7ff5907e36fc05d9b9f8cef5ae) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-laziness-blockquotes`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-laziness-blockquotes.html) rule

- [#43](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/43) [`a2988c2`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/a2988c2a8a320dc4d43fada6001e1c1d607c881e) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-multiple-empty-lines`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-multiple-empty-lines.html) rule

## 0.9.0

### Minor Changes

- [#38](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/38) [`a3e2089`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/a3e20897258886ecb93d9833e7160d4126b055a2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/heading-casing`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/heading-casing.html) rule to enforce consistent casing in headings

- [#40](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/40) [`0a50620`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/0a50620959563001ba38d5e2bf5a0e3fd064ada2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/canonical-code-block-language`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/canonical-code-block-language.html) rule

## 0.8.0

### Minor Changes

- [#36](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/36) [`509dd4a`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/509dd4afc42c94e4c666cdb772323723c878b5ca) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat([markdown-preferences/prefer-link-reference-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html)): add support for image urls

- [#34](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/34) [`99692a0`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/99692a0d16d7c9595f1547b2986636e8e9230ac8) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/sort-definitions`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/sort-definitions.html) rule

### Patch Changes

- [#36](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/36) [`509dd4a`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/509dd4afc42c94e4c666cdb772323723c878b5ca) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/prefer-link-reference-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html)): false positives for autolinks (`<url>` and url text)

## 0.7.0

### Minor Changes

- [`2e9cbd4`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/2e9cbd401c4d805b917d64d933ee15c0ee452afc) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/definitions-last`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/definitions-last.html) rule

### Patch Changes

- [#31](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/31) [`c98f496`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/c98f496f91d92c437b71d36077cee263a89e2684) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix([markdown-preferences/prefer-link-reference-definitions](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html)): wrong autofix for image links

## 0.6.0

### Minor Changes

- [#25](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/25) [`7f45288`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7f4528823517f8282bb4218f49b28c2bec4467d9) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat(prefer-inline-code-words): improve word detection

- [#25](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/25) [`7f45288`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7f4528823517f8282bb4218f49b28c2bec4467d9) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat(prefer-linked-words): improve word detection

- [#27](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/27) [`1d67c5b`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/1d67c5b4501b630ab1293f018dd8db2ef979e93c) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/prefer-link-reference-definitions`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-link-reference-definitions.html) rule

## 0.5.0

### Minor Changes

- [#20](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/20) [`7c8678e`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7c8678e3d01adf31554ed87ac23ad2508c378600) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat(prefer-linked-words): add ignores option

- [#24](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/24) [`5c1fdf9`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/5c1fdf9b24082c62a8dac921222081ea3cd2efc1) Thanks [@ota-meshi](https://github.com/ota-meshi)! - **BREAKING!**(prefer-linked-words): change the rule to not ignore headings and footnotes by default

- [#20](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/20) [`7c8678e`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7c8678e3d01adf31554ed87ac23ad2508c378600) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat(prefer-inline-code-words): add ignores option

### Patch Changes

- [#23](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/23) [`ffba446`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/ffba44605fae9c91ac86138d7d992465f69ef543) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix: export rule config types

## 0.4.0

### Minor Changes

- [#16](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/16) [`1bd0fc1`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/1bd0fc111b21442ec9f974fa6f935e9616331647) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/prefer-inline-code-words`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/prefer-inline-code-words.html) rule

## 0.3.3

### Patch Changes

- [#13](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/13) [`cfa1d96`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/cfa1d968cd04632028ba51af66edafe5205504b9) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix(prefer-linked-words): false positive with CJK characters

## 0.3.2

### Patch Changes

- [#10](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/10) [`7b41319`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/7b41319ae75013e6c413f99a2ca4764c090cc25a) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix(prefer-linked-words): false positive for footnoteDefinition

## 0.3.1

### Patch Changes

- [#8](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/8) [`b926faf`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/b926faf6ff2fe6f6faab87f34eed40011e2ee955) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix(no-trailing-spaces): false positives for comments

## 0.3.0

### Minor Changes

- [`36c802f`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/36c802f7831b592972f9af2d9fddc69fdff0aa8b) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-trailing-spaces`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-trailing-spaces.html) rule

## 0.2.0

### Minor Changes

- [#5](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/5) [`07932ad`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/07932adf0f50199017cc16078c5e4b27db53a597) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: add [`markdown-preferences/no-text-backslash-linebreak`](https://ota-meshi.github.io/eslint-plugin-markdown-preferences/rules/no-text-backslash-linebreak.html) rule

## 0.1.1

### Patch Changes

- [#3](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/3) [`00e2e20`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/00e2e20906e805e96bb1e07a9c2a00d5bdf4abc2) Thanks [@ota-meshi](https://github.com/ota-meshi)! - fix(prefer-linked-words): some bugs

## 0.1.0

### Minor Changes

- [#1](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/pull/1) [`1cb3ed0`](https://github.com/ota-meshi/eslint-plugin-markdown-preferences/commit/1cb3ed0bce99028c8313b9b5600d83e2d19b8f54) Thanks [@ota-meshi](https://github.com/ota-meshi)! - feat: implement eslint-plugin-markdown-preferences
