<!--
  - SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->

# Changelog

All notable changes to Kanso are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
This file is generated from Conventional Commits by semantic-release — do not edit by hand.

# [0.51.0](https://github.com/aktasfatih/kanso/compare/v0.50.1...v0.51.0) (2026-12-21)


### Bug Fixes

* skip disabled address books when opening a linked contact ([eb016ec](https://github.com/aktasfatih/kanso/commit/eb016ecb778b9cf36c57caae56663270daa64196))


### Features

* complete the French translation ([616ba95](https://github.com/aktasfatih/kanso/commit/616ba951258edfa9a4de6df62b970e79fb3e6763))
* open a linked contact in the Contacts app by clicking its name on the card ([48a5853](https://github.com/aktasfatih/kanso/commit/48a5853245c321287fb27ced387b43648879f8d7)), closes [#277](https://github.com/aktasfatih/kanso/issues/277)

## [0.50.1](https://github.com/aktasfatih/kanso/compare/v0.50.0...v0.50.1) (2026-12-18)


### Bug Fixes

* **deps:** bump the npm-production group with 11 updates ([10bf63e](https://github.com/aktasfatih/kanso/commit/10bf63e0b24626c4e8d0495f8fb1333732c0e01a))
* **deps:** bump the npm-production group with 6 updates ([52c2c7c](https://github.com/aktasfatih/kanso/commit/52c2c7ce7c9679b987416326f563eb9af48c8ee8))

# [0.50.0](https://github.com/aktasfatih/kanso/compare/v0.49.0...v0.50.0) (2026-12-06)


### Bug Fixes

* cards can be dragged to another column while a custom sort is active ([33516fe](https://github.com/aktasfatih/kanso/commit/33516fe2902b3aa38d7c561f770dcf74bfc0c02a)), closes [#252](https://github.com/aktasfatih/kanso/issues/252)
* **deps:** bump the npm-production group with 2 updates ([5240a24](https://github.com/aktasfatih/kanso/commit/5240a249470dcaa37bf4f8d46975ada1bc86b369))
* distinguish localization labels by context ([490ed47](https://github.com/aktasfatih/kanso/commit/490ed472f16e2c981ee858817fabce94c456e8e8))
* **l10n:** use a case-neutral Czech label before reviewer names ([3047d76](https://github.com/aktasfatih/kanso/commit/3047d7632857f3eb0c435440800a8287f7e7feb4))
* translate the comment permission label ([15e1b22](https://github.com/aktasfatih/kanso/commit/15e1b22c8e72c1c4b2e4f85ab5a57d4a0d34d633))


### Features

* add a complete Czech translation ([57d70ff](https://github.com/aktasfatih/kanso/commit/57d70ff7d1a6879c984e84f58e3111bb011f5aaf))

# [0.49.0](https://github.com/aktasfatih/kanso/compare/v0.48.0...v0.49.0) (2026-12-04)


### Bug Fixes

* **deps:** bump the npm-production group across 1 directory with 10 updates ([f7fe5f3](https://github.com/aktasfatih/kanso/commit/f7fe5f31d1307b3e697aaab675ca116a11cd01e5))
* **deps:** bump the npm-production group with 8 updates ([1213f2b](https://github.com/aktasfatih/kanso/commit/1213f2b8563ae7363147331c336707c2146a4cc1))
* keep the board filter when opening and closing a card ([d4059d9](https://github.com/aktasfatih/kanso/commit/d4059d993b9b28eae4507223ce2c7536ad0f5aed))


### Features

* list saved filters under their board in the sidebar ([90d4913](https://github.com/aktasfatih/kanso/commit/90d49136b42dc13bb18bc2af7b0e5ea8e0facb93))

# [0.48.0](https://github.com/aktasfatih/kanso/compare/v0.47.0...v0.48.0) (2026-11-21)


### Bug Fixes

* keep moved card references linked in descriptions and comments ([ece2ff2](https://github.com/aktasfatih/kanso/commit/ece2ff2190353a9cdae96201056070a66b02365a))
* **l10n:** translate project archive and updated sort controls ([dbdcd5c](https://github.com/aktasfatih/kanso/commit/dbdcd5c99d6fb0f8f260ea6e128c6830d2235498))
* preserve GitLab settings after delayed configuration reads ([94cbe97](https://github.com/aktasfatih/kanso/commit/94cbe9709fee28c88b99cf8e1e7f3f37126d2c86))
* refresh moved references when destination access changes ([8fc07c1](https://github.com/aktasfatih/kanso/commit/8fc07c180f20b239cbf06e143e1fee52ea8be173))
* restore keyboard focus after closing the project editor ([9374bb4](https://github.com/aktasfatih/kanso/commit/9374bb44bb6fede81ba75cbd9b1d5208ecd8d177))
* restore remote dates after unchanged input blur ([fc28d9c](https://github.com/aktasfatih/kanso/commit/fc28d9c41560adce3038984f3df037be83f749aa))


### Features

* add GitLab issue and merge request webhooks ([13e4ae2](https://github.com/aktasfatih/kanso/commit/13e4ae27a782cad6f3e62a8c0187b19add52148e))
* archive and restore projects while preserving their history ([0a29cb6](https://github.com/aktasfatih/kanso/commit/0a29cb64597797703576827583898cb3e468f70b))
* improve card editing and sort by last update ([965c3c0](https://github.com/aktasfatih/kanso/commit/965c3c0ca5af88443845998a1e883b4e40fbf09d))

# [0.47.0](https://github.com/aktasfatih/kanso/compare/v0.46.0...v0.47.0) (2026-11-19)


### Bug Fixes

* **deps:** bump @nextcloud/dialogs from 7.5.0 to 8.0.0 ([699d1ae](https://github.com/aktasfatih/kanso/commit/699d1aef8824fc0f08e48b5630ad371717be1917))
* **deps:** bump the npm-production group with 8 updates ([259f6b5](https://github.com/aktasfatih/kanso/commit/259f6b53f3a98f858a58cdd09ad8ddf29e70d73b))
* **deps:** migrate dialogs to version 8 ([bba0c97](https://github.com/aktasfatih/kanso/commit/bba0c9707b12e188536469818a6e333dae721a28))
* preserve time attribution and stabilize card interactions ([97a3e1a](https://github.com/aktasfatih/kanso/commit/97a3e1a6e08d4547b80d33bfe5a255b55ac2821d))
* **sharing:** refresh permissions before enabling the next change ([302096d](https://github.com/aktasfatih/kanso/commit/302096d5fea1aeb8183bd2a056550f62b356d7c9))
* **sharing:** refresh permissions before enabling the next change ([77e4797](https://github.com/aktasfatih/kanso/commit/77e479760661f4e40cec3261227bd6516ca8e193))
* **sharing:** refresh permissions before enabling the next change ([e20065a](https://github.com/aktasfatih/kanso/commit/e20065aad0aa2f80ed6476c492dbc9e8a1a0af80))
* **sharing:** refresh permissions before enabling the next change ([57fb8cd](https://github.com/aktasfatih/kanso/commit/57fb8cdd3eecfe95a1efc2a58e33e22418137576))


### Features

* improve project progress, time tracking, and card usability ([0241214](https://github.com/aktasfatih/kanso/commit/0241214d8945dac9789bea54e5dfbba419690cdd))

# [0.46.0](https://github.com/aktasfatih/kanso/compare/v0.45.1...v0.46.0) (2026-11-15)


### Bug Fixes

* **automation:** keep trigger and action labels readable ([f66b289](https://github.com/aktasfatih/kanso/commit/f66b28971a9d56525b2a6beb1de13de129de7e6e))
* **calendar:** include cards with only a start date ([2f05156](https://github.com/aktasfatih/kanso/commit/2f05156ff618bbc618be7796d7cfe22c9ddf7ca9)), closes [#49](https://github.com/aktasfatih/kanso/issues/49)
* **calendar:** preserve task reads and reject unsupported writes ([f1a9049](https://github.com/aktasfatih/kanso/commit/f1a9049d89765c1a5f102a90b3b0a90dee8780f8))
* **cards:** complete parents after their final checklist step ([343d6a3](https://github.com/aktasfatih/kanso/commit/343d6a32351dfb792bd245f07a3b341c57aefa0f))
* **cards:** preserve concurrent edits when moving cards between boards ([2b4744f](https://github.com/aktasfatih/kanso/commit/2b4744f0efadb88c3b7120263439bd021b14f09e))
* **cards:** preserve moved references and prevent number reuse ([9120b1f](https://github.com/aktasfatih/kanso/commit/9120b1f0202f3a463c6009c37e96a0595b9cd0ba))
* **cards:** preserve newer hierarchy edits when a move fails ([5716aca](https://github.com/aktasfatih/kanso/commit/5716aca5eac9db63aef32e5ee943d25f83c4227b))
* **cards:** preserve newer state when archive or delete fails ([b8ce57c](https://github.com/aktasfatih/kanso/commit/b8ce57c4bca149750ff013e7b9b427323b7dfe92))
* **cards:** prevent moved references opening unrelated cards ([d7d0fa6](https://github.com/aktasfatih/kanso/commit/d7d0fa6f1dc8cd3475ff01ae0fd86f1ef4a90f8d))
* **cards:** retain available numbering history during upgrades ([029bff9](https://github.com/aktasfatih/kanso/commit/029bff97ee2b88409487e3ed7e34181465701b9c))
* **checklist:** keep due dates and pickers within narrow cards ([ba8aca4](https://github.com/aktasfatih/kanso/commit/ba8aca4ce3b10a9fd751b12177f06bab2e465fe5))
* collapse new-comment composer until focused ([87d5444](https://github.com/aktasfatih/kanso/commit/87d544495e56af703a3d9ddcd27777810db209ae))
* **deps:** patch browser and MCP security dependencies ([1b0f8c5](https://github.com/aktasfatih/kanso/commit/1b0f8c56f0b6c0bc34df9267af59c30823659ab4))
* **dev:** report database startup failures before install ([fdcf9c3](https://github.com/aktasfatih/kanso/commit/fdcf9c315a33d71ae5e443c54628e10e1d4f020d))
* handle SQLite contention during card edits ([75ff0ef](https://github.com/aktasfatih/kanso/commit/75ff0efd43ed4d6f7275ac4b325f785c0ada37e8))
* **hierarchy:** show archived sub-cards as resolved ([e26c0d9](https://github.com/aktasfatih/kanso/commit/e26c0d9974d25c8e12e95e93a8a10911d08e37fc))
* keep public board attribution above the guest banner ([e4ef5ba](https://github.com/aktasfatih/kanso/commit/e4ef5badc70415cb2e074f5f718c190b56eb3af9))
* let IME keyboards finish text before Enter saves ([14bbc8f](https://github.com/aktasfatih/kanso/commit/14bbc8f17855d57438205641a82ce6f4ff5128b7))
* **mcp:** return current card details after updates ([52c1f3e](https://github.com/aktasfatih/kanso/commit/52c1f3ee84afe8ad45728bfc0ef1b9f72d1bfdee))
* preserve project lead labels and respect settings permissions ([1808ab5](https://github.com/aktasfatih/kanso/commit/1808ab5f63749634ea32eeb6ecd0538a023f6064))
* **projects:** preserve drafts when delayed writes finish after navigation ([bb5975a](https://github.com/aktasfatih/kanso/commit/bb5975a288d41aac8b6510d242745681a18da154))
* **search:** exclude templates and their comments ([f4e6fd4](https://github.com/aktasfatih/kanso/commit/f4e6fd48e5b7b24239dce8e511662e5f9b02123a))
* show accurate and bounded review errors ([dad60a2](https://github.com/aktasfatih/kanso/commit/dad60a299170a4b3cb0b93ecbe508c199c0f3e56))
* show project membership changes immediately ([5ba6487](https://github.com/aktasfatih/kanso/commit/5ba6487cf7b851af9b08d67e3ad9acd464f87b1a))
* **users:** clean up personal data after account deletion ([3faa3a9](https://github.com/aktasfatih/kanso/commit/3faa3a9c2a4f7f67845ebacc6850026c138c9a9d))
* **webhooks:** keep signed deliveries available after invalid requests ([8b89e02](https://github.com/aktasfatih/kanso/commit/8b89e02282a742653b9daba5738aea194ec8f65f))


### Features

* **boards:** add optional single-assignee boards ([6e9a62b](https://github.com/aktasfatih/kanso/commit/6e9a62b8f832e0bbd15d67449b1cf39f13a9590d))
* **boards:** restore deleted boards for 30 days ([16c6424](https://github.com/aktasfatih/kanso/commit/16c6424c910967ff9ba7a3c2b4fb8dcb06acb3a9))
* **calendar:** filter personal calendars to assigned cards ([6aba31f](https://github.com/aktasfatih/kanso/commit/6aba31f73e01549a33d555c0a6d66166664e9fe1))
* **projects:** add project leads and lifecycle status ([fee003e](https://github.com/aktasfatih/kanso/commit/fee003e4ef3041caea538dde6803afcb640407cb))
* **sharing:** let members comment without editing cards ([b33e2e7](https://github.com/aktasfatih/kanso/commit/b33e2e7f984a41751fc039c32e7f5ca4449ed306))

## [0.45.1](https://github.com/aktasfatih/kanso/compare/v0.45.0...v0.45.1) (2026-11-11)


### Bug Fixes

* a card update arriving while you type no longer wipes the date or field you are editing ([486e215](https://github.com/aktasfatih/kanso/commit/486e215ae8645f3c518563bca0c536da6885d172))
* dates and fields typed in a card no longer vanish while its timer is running ([ff7616b](https://github.com/aktasfatih/kanso/commit/ff7616ba9d655babe44a541415cffac5eb61f3a8))
* **deps:** bump the npm-production group across 1 directory with 11 updates ([816d663](https://github.com/aktasfatih/kanso/commit/816d6637cb59741d4a41438511d14b68649551c9))
* WIP limits, review stages and project dates keep what you type when the board or project updates ([6020d73](https://github.com/aktasfatih/kanso/commit/6020d73fba6db02d18896cd5beb713de731b3353))

# [0.45.0](https://github.com/aktasfatih/kanso/compare/v0.44.2...v0.45.0) (2026-11-06)


### Bug Fixes

* board sharing now follows the Nextcloud sharing settings ([3718aa8](https://github.com/aktasfatih/kanso/commit/3718aa8b2cffb8412ff52531e342b1c48adcb47c))
* making an external board member internal now checks the sharing settings ([8bd63da](https://github.com/aktasfatih/kanso/commit/8bd63da5803fea612cdc149a5c9ad05758526725))
* **mcp:** report a completed leave even if the follow-up check fails ([5e1e389](https://github.com/aktasfatih/kanso/commit/5e1e3894c9edcdf625acafc5544354a67f7d4ce2))
* shared projects stay current and keep collaborators' edits ([3fce281](https://github.com/aktasfatih/kanso/commit/3fce281eb016c1e60e87618b54490a3e6135dd5b))


### Features

* **mcp:** manage project shares from the MCP server ([352bdb5](https://github.com/aktasfatih/kanso/commit/352bdb56adbda2e9fa21195da3bfa7af501e9fc9))
* share projects with users and groups ([f804192](https://github.com/aktasfatih/kanso/commit/f80419214ed32b61363be1797b60f90f95a86b92))

## [0.44.2](https://github.com/aktasfatih/kanso/compare/v0.44.1...v0.44.2) (2026-11-04)


### Bug Fixes

* allow clearing a column's WIP limit from board settings ([378b7e0](https://github.com/aktasfatih/kanso/commit/378b7e02222d5f637ad9269721c90fc37d29d3c2)), closes [#222](https://github.com/aktasfatih/kanso/issues/222)
* keep a column's WIP limit when board settings gets an invalid number ([b93d4b6](https://github.com/aktasfatih/kanso/commit/b93d4b68bb12b7decc873545c1b407e2acf122e5))
* mobile keyboards show an Enter key on every press-Enter-to-save field ([9083926](https://github.com/aktasfatih/kanso/commit/9083926336575287bbb771cc2cd5288a88937465))
* pressing Enter in search no longer opens a result for the previous term ([60b138c](https://github.com/aktasfatih/kanso/commit/60b138c5afdf19655c1aa76aca52278817fdd0fc))
* pressing Enter in search opens the first result when none is highlighted ([9fcb8d8](https://github.com/aktasfatih/kanso/commit/9fcb8d8c14e961385f9e59c7f21806e7464e2240))
* pressing Enter on mobile adds the checklist item instead of jumping to sub-cards ([1634416](https://github.com/aktasfatih/kanso/commit/1634416df0e5d555b10341d31184ba3901678bb0)), closes [#221](https://github.com/aktasfatih/kanso/issues/221)
* reject decimal and exponent WIP limits instead of truncating them ([2a86a4f](https://github.com/aktasfatih/kanso/commit/2a86a4f1793748c44290df2942e8e57c5a24c945))

## [0.44.1](https://github.com/aktasfatih/kanso/compare/v0.44.0...v0.44.1) (2026-10-31)


### Bug Fixes

* check email intake throughout the day ([c422b39](https://github.com/aktasfatih/kanso/commit/c422b393f338918d02aeb16cfaf3965c94b869b7))

# [0.44.0](https://github.com/aktasfatih/kanso/compare/v0.43.0...v0.44.0) (2026-10-31)


### Bug Fixes

* add files to cards from the Files menu ([a1a5b3c](https://github.com/aktasfatih/kanso/commit/a1a5b3cb291c88eb1d7b371b915acd79c5543bf1))
* add space between empty board actions ([5f6d930](https://github.com/aktasfatih/kanso/commit/5f6d930f21554a80f29d94728010d70233d8ddb3))
* address review feedback for board workflows ([4f0d126](https://github.com/aktasfatih/kanso/commit/4f0d1260306b0c1114bb3f3072c29f2ca04420c3))
* allow the command palette with board settings open ([7743a4f](https://github.com/aktasfatih/kanso/commit/7743a4f08126f9ef509a138aaa051ac9e8d5bd6f))
* announce special characters correctly to screen readers ([a244e87](https://github.com/aktasfatih/kanso/commit/a244e87ac8d6cf3173e0637633585782cbdf0131))
* keep card changes tied to their original board ([8158450](https://github.com/aktasfatih/kanso/commit/8158450a9dc9fcce2196b8e343e803f966ca6084))
* limit repeated mailbox connection tests ([24d58a7](https://github.com/aktasfatih/kanso/commit/24d58a71321f2664debeae3565640b3a0dd0dd6b))
* make board settings accessible as a non-modal dialog ([ed75c49](https://github.com/aktasfatih/kanso/commit/ed75c497baf0042fb74c54f97dd8857db245451f))
* move comment order control into discussion header ([da23cba](https://github.com/aktasfatih/kanso/commit/da23cbadcb13cc37a7319b317ff13ea70e506d23))
* preserve board descriptions when importing ([49f091e](https://github.com/aktasfatih/kanso/commit/49f091ecdde63ada426e78e6004c4bac59295ec3))
* preserve card updates when other changes fail ([30d87ec](https://github.com/aktasfatih/kanso/commit/30d87ecb2ad7253f4c9502474449760ef1dcae8a))
* restore mobile scrolling after opening due dates ([74a8410](https://github.com/aktasfatih/kanso/commit/74a84104dedac26c94073ff34a7e09829ecfecfd))
* scroll full-page cards as one page ([1a80911](https://github.com/aktasfatih/kanso/commit/1a809118b26791ff978ea51ee4391acf7a746138))
* support the Files menu on Nextcloud 32 ([1f15f99](https://github.com/aktasfatih/kanso/commit/1f15f99abfedc8602a3e81a5e76e038b52871cd9))


### Features

* add an early due date reminder option ([96edd24](https://github.com/aktasfatih/kanso/commit/96edd248bfe93b9e8046c08aed95b8fd14b00c62))
* configure board estimates through MCP ([6bc7a0a](https://github.com/aktasfatih/kanso/commit/6bc7a0a9ceac7d18ab807eb3b28ea189704b8f20))
* filter and organize your assigned tasks ([522ad3a](https://github.com/aktasfatih/kanso/commit/522ad3ad9ebe85556ee29fc3375c99b66d9d8374))
* filter custom views by labels ([cac260e](https://github.com/aktasfatih/kanso/commit/cac260ec6e744d4f2ac746f10798aa3c84066a72))
* keep description formatting tools in view ([bebf61f](https://github.com/aktasfatih/kanso/commit/bebf61f7ca6aafdae117506d40a6514c9019c31c))
* leave the card composer with Escape ([4f991e5](https://github.com/aktasfatih/kanso/commit/4f991e5515bd59cdfca59b1bb183abc274778680))
* open the command palette throughout Kanso ([655c210](https://github.com/aktasfatih/kanso/commit/655c210f50927c410e0402ec2c60b7369d1a9ad7))
* search labels when editing cards ([a18fc55](https://github.com/aktasfatih/kanso/commit/a18fc55d11a0d34da71e30bbf94995b8ff6ffd4f)), closes [#11269](https://github.com/aktasfatih/kanso/issues/11269)
* select board cards with keyboard shortcuts ([726776e](https://github.com/aktasfatih/kanso/commit/726776e672575c375337d30a710a33ec64c6b52f)), closes [#11547](https://github.com/aktasfatih/kanso/issues/11547)
* select related cards on the board ([3312203](https://github.com/aktasfatih/kanso/commit/331220314bc34e9b3dd1e43d778dfb171158ce94))
* show project colors beside card references ([9b1485f](https://github.com/aktasfatih/kanso/commit/9b1485f2f0d386376d746b796da2ee490f8b3ecb))

# [0.43.0](https://github.com/aktasfatih/kanso/compare/v0.42.0...v0.43.0) (2026-10-30)


### Bug Fixes

* allow nullable card history boolean ([9a24cf6](https://github.com/aktasfatih/kanso/commit/9a24cf65f86f21f2b09fcbc3aa197b52b17c1091))
* **cards:** keep discussions and files when moving boards ([39d4b7e](https://github.com/aktasfatih/kanso/commit/39d4b7edc84931e51c1803c20583e46b9cb28572)), closes [#212](https://github.com/aktasfatih/kanso/issues/212)
* **cards:** preserve connected cards when moving boards ([aa47d08](https://github.com/aktasfatih/kanso/commit/aa47d084da8c8766e3da963c3e5d5b9dcaef0634)), closes [#212](https://github.com/aktasfatih/kanso/issues/212)
* **cards:** protect attachments when a move fails ([a31b09f](https://github.com/aktasfatih/kanso/commit/a31b09fc9eff81f6f7e8ecdea5fa30c8ea7a2184))
* **comments:** keep the discussion pane at full height with the order toggle ([813c20a](https://github.com/aktasfatih/kanso/commit/813c20acb63a0ecf8aa35330dd78618074177a2a)), closes [#10657](https://github.com/aktasfatih/kanso/issues/10657)
* **comments:** keep the order toolbar usable in the bottom layout and narrow panes ([6d4bcbe](https://github.com/aktasfatih/kanso/commit/6d4bcbeb5745c54232186cdd70342e0080385658))
* **icons:** show a pin instead of a star on the pin/unpin toggle ([8cc352c](https://github.com/aktasfatih/kanso/commit/8cc352c368252209571ee3bd13ea9df3b97dd6ac)), closes [#140](https://github.com/aktasfatih/kanso/issues/140)


### Features

* **comments:** add a newest-first / oldest-first toggle for card discussion comments ([4048e7a](https://github.com/aktasfatih/kanso/commit/4048e7a826b9bfffe270dd1f064ad1155fe01d49)), closes [#200](https://github.com/aktasfatih/kanso/issues/200)

# [0.42.0](https://github.com/aktasfatih/kanso/compare/v0.41.0...v0.42.0) (2026-10-28)


### Bug Fixes

* **actors:** keep AI attribution visible on compact review pills ([8eb8c24](https://github.com/aktasfatih/kanso/commit/8eb8c2449d8001d98ef6b3f167b309a7a46544c1))
* address CodeRabbit review findings on actor names, reviewer display, and e2e refs ([73985e2](https://github.com/aktasfatih/kanso/commit/73985e2e86ed2181170fe7f6200dc74e379ecb21))
* **boards:** keep parent open while its checklist has open steps ([34e0d23](https://github.com/aktasfatih/kanso/commit/34e0d23ab6f1563ec38a7f4af508c06e62b4f28a)), closes [#198](https://github.com/aktasfatih/kanso/issues/198)
* **e2e:** repair the five failing specs from the KANSO-360 rework and review fixes ([86e829d](https://github.com/aktasfatih/kanso/commit/86e829d518c5edf05063b4ca25819e6a074ae42a)), closes [#10923](https://github.com/aktasfatih/kanso/issues/10923)
* **mcp:** surface which review blocks marking a card done ([be12dfe](https://github.com/aktasfatih/kanso/commit/be12dfe949e47ec5853d2261803d19183036d106))


### Features

* **actors:** optional AI actor name on comments, reviews, and assignees ([022bc9d](https://github.com/aktasfatih/kanso/commit/022bc9d606ce8c26b8a0614a0792296ee31e5e07))
* **boards:** make "parent done when sub-issues done" an opt-in board setting ([e2076db](https://github.com/aktasfatih/kanso/commit/e2076dbe0ac16cf77506a143772de275a1731b04)), closes [#198](https://github.com/aktasfatih/kanso/issues/198)
* **projects:** show each card's board reference in the project view ([4191953](https://github.com/aktasfatih/kanso/commit/4191953de68183ff7b1b730d7d66efec820c418c))
* **search:** find cards by id and KANSO-<n> reference ([dbf1141](https://github.com/aktasfatih/kanso/commit/dbf1141119edd82839bc8319de298fdcf0bbb8ea))

# [0.41.0](https://github.com/aktasfatih/kanso/compare/v0.40.0...v0.41.0) (2026-10-26)


### Bug Fixes

* **boards:** add spacing between the project dot and name in the card modal ([d04a8db](https://github.com/aktasfatih/kanso/commit/d04a8dbd7808321ee8f749d415249f6ea95dacda))
* **boards:** place project dots on the card title row to save vertical space ([c3cca00](https://github.com/aktasfatih/kanso/commit/c3cca00ffe3a3680e62530611d29c01dcc52810d))
* **boards:** tick the row checkbox when clicked in the trash and archived views ([d3e3ceb](https://github.com/aktasfatih/kanso/commit/d3e3ceb65c38a77d046f830e7f739c73facc250c))
* **boards:** validate access before revealing a missing stack on bulk restore ([29d1334](https://github.com/aktasfatih/kanso/commit/29d1334cb1541345d23590f4c7f37680c7146f90))
* keep project colors in board deltas and skip restoring cards whose stack is gone ([e10bf6e](https://github.com/aktasfatih/kanso/commit/e10bf6e8bdea1f451f5b9c121502661952c9bafd)), closes [#197](https://github.com/aktasfatih/kanso/issues/197)
* **views:** show assignee and owner display names in the Views feed ([ce9df65](https://github.com/aktasfatih/kanso/commit/ce9df65e919997e0e7313e2dc32fbf156b44d1e3))


### Features

* **projects:** show a card's project color on the board so cards are easy to identify by project ([b2ad8e5](https://github.com/aktasfatih/kanso/commit/b2ad8e5f751cdfc56415cb91231841de60aa45a5))
* **trash:** restore multiple deleted cards from Trash in one action ([884d05e](https://github.com/aktasfatih/kanso/commit/884d05ed67995e48c14efc3a09fec8675aacbe73))

# [0.40.0](https://github.com/aktasfatih/kanso/compare/v0.39.0...v0.40.0) (2026-10-22)


### Bug Fixes

* **boards:** ignore a saved estimate sort while the board hides estimates ([591544e](https://github.com/aktasfatih/kanso/commit/591544e21a3b66e7786bb8430a1f60d20ec2ff38))
* **deps:** bump the npm-production group with 12 updates ([87ff5da](https://github.com/aktasfatih/kanso/commit/87ff5da36f560475aaa5834292cba406be7df3b5))
* **projects:** use singular units for one point or one card in the project health panel ([dc6aa1a](https://github.com/aktasfatih/kanso/commit/dc6aa1a33f26c925e1800ee0ef30e8587ab2c414))


### Features

* **boards:** estimate on any scale, including your own custom labels ([a2449e4](https://github.com/aktasfatih/kanso/commit/a2449e44d0849f4e7ac099428d46ca61e877bef9))
* **boards:** hide card estimates with the Card fields setting ([4550f68](https://github.com/aktasfatih/kanso/commit/4550f68182e2877b6f9cb56a71ff6d284a71dcb7))
* **mcp:** manage your projects from an AI assistant ([d8c621c](https://github.com/aktasfatih/kanso/commit/d8c621c5d3f049e8b4b3bc6bd35f548c4cf7abbc))
* **mcp:** read a project's forecast and set its start and target dates ([7007bce](https://github.com/aktasfatih/kanso/commit/7007bce49212853a4d0fd8893d411e25e9fc2979))
* **mcp:** show each board's valid estimate labels ([40cdea6](https://github.com/aktasfatih/kanso/commit/40cdea6497f22eec1f932fe85b2058095015e411))
* **projects:** give descriptions, discussions and the timeline the full page width ([c5d61ab](https://github.com/aktasfatih/kanso/commit/c5d61ab8211f37feec511bd4229e9c1dc97a11d4))
* **projects:** pin projects to the sidebar ([335a2ee](https://github.com/aktasfatih/kanso/commit/335a2ee4b7a00a16204478307c3fecec526f3a66))
* **projects:** see when a project will finish and whether it is on track ([8f2e854](https://github.com/aktasfatih/kanso/commit/8f2e8544394a0b75be05a07ad7870bd9c7473c1c))

# [0.39.0](https://github.com/aktasfatih/kanso/compare/v0.38.3...v0.39.0) (2026-10-19)


### Bug Fixes

* give the empty "From template" and "No folders yet" menu entries proper spacing ([54ff15e](https://github.com/aktasfatih/kanso/commit/54ff15ef7287d627154b5785e28addded2a37d1f))
* keep the card composer focused after adding a card so you can type the next one ([ca5f78f](https://github.com/aktasfatih/kanso/commit/ca5f78f983fbd0fc0bc709deb6cfce7404150417)), closes [#10834](https://github.com/aktasfatih/kanso/issues/10834)
* render multi-line code blocks as proper blocks in descriptions and comments ([03cd177](https://github.com/aktasfatih/kanso/commit/03cd1777159c436a3ea5d7c9aec5bb976b1ef593))
* stop the "Blocked" badge from revealing cards you cannot see ([dd0b0de](https://github.com/aktasfatih/kanso/commit/dd0b0debf4a0d35be33f3948ad09a81d1499181e)), closes [#11080](https://github.com/aktasfatih/kanso/issues/11080)


### Features

* confirm a newly created card with a toast that opens it ([c6ebd01](https://github.com/aktasfatih/kanso/commit/c6ebd01c3df0916deb858bcf0ccfc3d2561e3811))
* copy the IDs of selected cards from the multi-select bar ([210e274](https://github.com/aktasfatih/kanso/commit/210e2740b9cfb53785cff3fc2676333a0815437b))
* link a card to a file in Nextcloud Files ([b067193](https://github.com/aktasfatih/kanso/commit/b0671937e3492c20de92a06ffde4713009763d4d))
* show a "Blocking" chip on cards that block other open cards ([e691fbc](https://github.com/aktasfatih/kanso/commit/e691fbc10a96cded371c9fa2ec6f8f5792f11d11))

## [0.38.3](https://github.com/aktasfatih/kanso/compare/v0.38.2...v0.38.3) (2026-10-18)


### Bug Fixes

* **deps:** bump @atlaskit/pragmatic-drag-and-drop from 3.1.0 to 4.0.0 ([237bdbd](https://github.com/aktasfatih/kanso/commit/237bdbd55ee79736d74ec9b7998ce166381e375b))

## [0.38.2](https://github.com/aktasfatih/kanso/compare/v0.38.1...v0.38.2) (2026-10-15)


### Bug Fixes

* **deps:** bump @atlaskit/pragmatic-drag-and-drop-hitbox ([afa215f](https://github.com/aktasfatih/kanso/commit/afa215fbb5548fb46633f6e9468848fa611d5a22))
* **deps:** bump the npm-production group with 2 updates ([30d4485](https://github.com/aktasfatih/kanso/commit/30d44852f27d0fbf344b98a5eba13ee69adc1842))

## [0.38.1](https://github.com/aktasfatih/kanso/compare/v0.38.0...v0.38.1) (2026-10-07)


### Bug Fixes

* **cards:** keep a failed Mark done on the card you pressed it on ([d0a6e7a](https://github.com/aktasfatih/kanso/commit/d0a6e7a08d04834e7788879ccdd3f3b5674f84cf))
* **cards:** keep a label you add while a priority is still saving ([fc7badd](https://github.com/aktasfatih/kanso/commit/fc7badd4921373f6e7ef271d04ecdf4a8a6ecf9b)), closes [#10927](https://github.com/aktasfatih/kanso/issues/10927)
* **cards:** keep an assignee you add while a label is still saving ([140b7b4](https://github.com/aktasfatih/kanso/commit/140b7b4039a710a6ca977cae3fb9640fd05209f4)), closes [#10923](https://github.com/aktasfatih/kanso/issues/10923)
* **cards:** keep the assignees you pick while the last one is still saving ([cd4be49](https://github.com/aktasfatih/kanso/commit/cd4be497d31602d3df4ad5185418d2d8f7e868c3)), closes [#10799](https://github.com/aktasfatih/kanso/issues/10799)
* **cards:** keep the labels you pick while the last one is still saving ([e33c5e7](https://github.com/aktasfatih/kanso/commit/e33c5e73d769833e3db22a63824d15d6762029c1)), closes [#10920](https://github.com/aktasfatih/kanso/issues/10920)
* **cards:** keep the projects you pick while the last one is still saving ([2e67b7e](https://github.com/aktasfatih/kanso/commit/2e67b7e03d86c38d07383dcf997568e4e5abcf95))
* **cards:** say which reviews are blocking when Mark done is refused ([bbb6302](https://github.com/aktasfatih/kanso/commit/bbb63021b79dd1f438461bf3d5970409c736ac53))
* **cards:** send a project pick to the card you picked it on ([c64ac75](https://github.com/aktasfatih/kanso/commit/c64ac754b9693b211ad003bbd56937a76121d61f))
* **deps:** bump the npm-production group with 7 updates ([111802e](https://github.com/aktasfatih/kanso/commit/111802e2c1c83cbd4f226e4803f79300508f8b4c))
* **install:** refuse to install without PHP's zip extension instead of breaking board export ([c5ef211](https://github.com/aktasfatih/kanso/commit/c5ef2113f6d601b58a06d49e8db13dfe2d3ac652))

# [0.38.0](https://github.com/aktasfatih/kanso/compare/v0.37.0...v0.38.0) (2026-10-04)


### Features

* give board settings the width its fields need, and a way to maximize it ([eaf4baf](https://github.com/aktasfatih/kanso/commit/eaf4baf721b80b05a360a0a5eb2de0e37c3daa8f)), closes [#180](https://github.com/aktasfatih/kanso/issues/180)
* say what a board is for, on demand from the board header ([bfafd6d](https://github.com/aktasfatih/kanso/commit/bfafd6d41f0eaad07b10333f957be3f5ef1535c9)), closes [#173](https://github.com/aktasfatih/kanso/issues/173)

# [0.37.0](https://github.com/aktasfatih/kanso/compare/v0.36.0...v0.37.0) (2026-10-01)


### Bug Fixes

* **a11y:** name the progress badges, and four other review fixes on [#174](https://github.com/aktasfatih/kanso/issues/174) ([c303111](https://github.com/aktasfatih/kanso/commit/c303111ce4269de9e313cc94969fcce58f7e5bb4))
* **backup:** name the restore route and what retention does not reclaim ([24c93f6](https://github.com/aktasfatih/kanso/commit/24c93f66c3bf91e1d83d76444e33eac7d976d5b8)), closes [#10477](https://github.com/aktasfatih/kanso/issues/10477) [#10477](https://github.com/aktasfatih/kanso/issues/10477) [#10674](https://github.com/aktasfatih/kanso/issues/10674)
* **board:** name the incoming board in the tab while it loads ([7d24c3a](https://github.com/aktasfatih/kanso/commit/7d24c3aa9ccd6e5a8a4f64ba883ead2780c52146))
* **cards:** show an assignee's name after a reload, even past the participants cap ([2ad99f2](https://github.com/aktasfatih/kanso/commit/2ad99f25d736ad4470ff97864b6588f475ddc20c))
* **deps:** bump the npm-production group with 4 updates ([d1aa8b1](https://github.com/aktasfatih/kanso/commit/d1aa8b1d4a34bb03214264838adb8058c73a76b7))
* **dev:** resolve the compose project name before guarding the down -v ([989ddb1](https://github.com/aktasfatih/kanso/commit/989ddb1e08b9336920086b763a73c90b100fd1a0))
* **icons:** stop handing Nextcloud the white app icon where it themes it for us ([c6f0160](https://github.com/aktasfatih/kanso/commit/c6f016064de1a60c5a2354787ec58efe83488f3a)), closes [#162](https://github.com/aktasfatih/kanso/issues/162) [#ffffff](https://github.com/aktasfatih/kanso/issues/ffffff) [#222](https://github.com/aktasfatih/kanso/issues/222) [#162](https://github.com/aktasfatih/kanso/issues/162)
* **public-share:** keep the share token out of quoted URLs on a public board ([a29613e](https://github.com/aktasfatih/kanso/commit/a29613e4e254d7d558124063edd70346ea6ed005)), closes [#10608](https://github.com/aktasfatih/kanso/issues/10608)
* **search:** leave archived cards out of search unless you ask for them ([93ea0d9](https://github.com/aktasfatih/kanso/commit/93ea0d9095af7dd70a3114edffff2652e5a9479f))
* **webhooks:** take in an issue that gains the intake label after it was opened ([93e53c7](https://github.com/aktasfatih/kanso/commit/93e53c7f9899dba3652f68c72c970c0038cd09de)), closes [#10566](https://github.com/aktasfatih/kanso/issues/10566)


### Features

* **archive:** restore several archived cards in one action ([86a7f29](https://github.com/aktasfatih/kanso/commit/86a7f29c5fd4d7b13cad2c75cc4dfa4a04c6e5fe))
* **compat:** support Nextcloud 35 ([c2557a7](https://github.com/aktasfatih/kanso/commit/c2557a7c2a248c27287286a5c09ab828448bfe55))
* **l10n:** finish the interface translation in all ten shipped languages ([d084f56](https://github.com/aktasfatih/kanso/commit/d084f567deee1be6f15eddd3e43d6ccfc6ef238f))
* **list-view:** show a late checklist step on the list row ([fc93d98](https://github.com/aktasfatih/kanso/commit/fc93d984edaf797842ed47c74489788b368bd4ff)), closes [#10696](https://github.com/aktasfatih/kanso/issues/10696) [#10708](https://github.com/aktasfatih/kanso/issues/10708)
* **webhooks:** card an issue with the labels it already has ([0139e0d](https://github.com/aktasfatih/kanso/commit/0139e0d3535a11b8e52735d990ebcbf323109c46)), closes [#10491](https://github.com/aktasfatih/kanso/issues/10491)

# [0.36.0](https://github.com/aktasfatih/kanso/compare/v0.35.0...v0.36.0) (2026-09-24)


### Bug Fixes

* add a second and third assignee to a card without the Assign button vanishing ([c31560b](https://github.com/aktasfatih/kanso/commit/c31560b904f93fdfe789d68498eb897dbab74bd2)), closes [#10603](https://github.com/aktasfatih/kanso/issues/10603)
* announce the assignee avatar stack and keep "+N" inside its badge at bigger font sizes ([8e05bba](https://github.com/aktasfatih/kanso/commit/8e05bba53214dcc44d2adeda392082988db51a52)), closes [#10659](https://github.com/aktasfatih/kanso/issues/10659)
* **attachments:** keep the board's files on screen when "Load more" fails ([e2747e9](https://github.com/aktasfatih/kanso/commit/e2747e928278a94fec14c6455fa9919431f52232))
* **backup:** stop promising a deleted backup is gone for good when it is not ([cbc7145](https://github.com/aktasfatih/kanso/commit/cbc71454fdeddb0636196a65ccfd6fb38991e5f1))
* **backup:** stop the static delete hint promising permanence to Files admins ([bc55a72](https://github.com/aktasfatih/kanso/commit/bc55a72397c9a05244d76a5a2212e3df1cdedaac))
* count only your own projects on a card, not everyone else's ([3256415](https://github.com/aktasfatih/kanso/commit/325641569435a782c2c44f6e9a361e981eb6e6e4))
* **deps:** bump the npm-production group across 1 directory with 19 updates ([4b7b4dc](https://github.com/aktasfatih/kanso/commit/4b7b4dc2045634a00d4fba3b55c59c58b9741a4f))
* find and assign anyone on a board shared with a large group, not just the first 25 ([028a26e](https://github.com/aktasfatih/kanso/commit/028a26eb5f52b2f5c1f1752e19a452a2783aa747))
* give the comments section the card window's full height on tall screens ([539facd](https://github.com/aktasfatih/kanso/commit/539facd82fd9fd17182d7a1103aaef43efe13bc9))
* keep keyboard focus on a picker row while its toggle is saving ([b9666dc](https://github.com/aktasfatih/kanso/commit/b9666dcd0c10db9ce43d434bfb996e7841eb4721))
* refresh the board attachments list as files change, and page through every file ([8ab5d65](https://github.com/aktasfatih/kanso/commit/8ab5d65149ec27e7b8be8468ce953cd026a2d1cf)), closes [#10670](https://github.com/aktasfatih/kanso/issues/10670) [#10738](https://github.com/aktasfatih/kanso/issues/10738)
* show a newly shared-with member in the assignee picker right away ([3b74731](https://github.com/aktasfatih/kanso/commit/3b74731f21561dde68f1080c6cf8a7c1d84f830d))
* stop offering assign and label controls to members who can only read a board ([99280df](https://github.com/aktasfatih/kanso/commit/99280dfa575d8dff0416487af3f760af30763bd3))
* stop PHP 8.5 logging a deprecation every time a review is requested ([1d1bf81](https://github.com/aktasfatih/kanso/commit/1d1bf81d34a7d62c495ac51e5e15c736bb50b94c))
* stop showing the whole editing toolbar to members who can only read a card ([de0121a](https://github.com/aktasfatih/kanso/commit/de0121ab16ee68ecbc76fac767690eaeb4401b6b))
* stop the hover preview from showing an overdue checklist as on track ([07bb8f5](https://github.com/aktasfatih/kanso/commit/07bb8f51713a0290294789b64b860807818d271f))


### Features

* find every file attached to a board without opening each card ([ff22823](https://github.com/aktasfatih/kanso/commit/ff22823a97f1bf35db9051a8445956645b54636b))
* remove a stored board backup from the admin settings panel ([8a8e8c2](https://github.com/aktasfatih/kanso/commit/8a8e8c2355cb4eedc96b07f8938a220e0f27dbfc))
* say what a column is for with a description under its name ([1cd33ba](https://github.com/aktasfatih/kanso/commit/1cd33ba051dc9affd0403cd7e09417496cd583ab))
* spot a card with an overdue checklist step straight from the board ([1260705](https://github.com/aktasfatih/kanso/commit/12607054ae4a04b93357b5e9a3f7cbbef7d3a412))

# [0.35.0](https://github.com/aktasfatih/kanso/compare/v0.34.1...v0.35.0) (2026-09-22)


### Bug Fixes

* **backup:** plainer backup settings that show only the destination you chose ([ac8d0aa](https://github.com/aktasfatih/kanso/commit/ac8d0aac0f39bba031011b27e2b540abc105f8c7)), closes [#161](https://github.com/aktasfatih/kanso/issues/161)
* **backup:** say a backup listing failed instead of showing an empty one ([7669124](https://github.com/aktasfatih/kanso/commit/76691240d97c3b7d3b3f5349c2c6ae1d4588f328))
* **backup:** say when your backups could not be read, instead of reporting none ([9e49a79](https://github.com/aktasfatih/kanso/commit/9e49a79031bfceaac3eb08f6cefaadc1747ba57c))
* **backup:** stop the settings page creating a backup folder it only meant to read ([b459fe4](https://github.com/aktasfatih/kanso/commit/b459fe42f8e3cf60cdf3cffb00cc7b6903a7ba84))


### Features

* **backup:** choose where scheduled backups are stored — Kanso's own storage or a Files folder ([a2b600c](https://github.com/aktasfatih/kanso/commit/a2b600c37e617959df77f6e96b97842277b57781)), closes [#10673](https://github.com/aktasfatih/kanso/issues/10673) [#161](https://github.com/aktasfatih/kanso/issues/161)
* **backup:** show admins how to keep scheduled backups out of their own activity feed ([8e11ce1](https://github.com/aktasfatih/kanso/commit/8e11ce14cf287bdc6a79ad8823ca7ffd239b7b5d)), closes [#161](https://github.com/aktasfatih/kanso/issues/161)
* **backup:** tell administrators how a scheduled backup run went ([84aab88](https://github.com/aktasfatih/kanso/commit/84aab88d2d4f1250016fd396e74a8beb77c371bf)), closes [#161](https://github.com/aktasfatih/kanso/issues/161)

## [0.34.1](https://github.com/aktasfatih/kanso/compare/v0.34.0...v0.34.1) (2026-09-21)


### Bug Fixes

* make the public share link fill the window instead of a narrow strip ([c56432d](https://github.com/aktasfatih/kanso/commit/c56432d53dedb259e53a1b1ce1c54cf0aaff1f13)), closes [#117](https://github.com/aktasfatih/kanso/issues/117)
* refuse to install on a PHP version too old to run Kanso ([c69bb2a](https://github.com/aktasfatih/kanso/commit/c69bb2adace4537c436a2ddd0ff9d40f2d0038b6)), closes [#158](https://github.com/aktasfatih/kanso/issues/158)
* **settings:** show the Kanso icon in Administration in your theme's colour, not always white ([12ac951](https://github.com/aktasfatih/kanso/commit/12ac951c019d51d2a91680cd043d4ee023ec8222)), closes [#162](https://github.com/aktasfatih/kanso/issues/162)
* stop reporting a server hiccup as "This board no longer exists" ([902b74e](https://github.com/aktasfatih/kanso/commit/902b74ebdaf0c8a1e8b9ba1d7820dcdb677e9728)), closes [#155](https://github.com/aktasfatih/kanso/issues/155)
* stop the "Add review type" button from sliding off the board settings sidebar ([60439b5](https://github.com/aktasfatih/kanso/commit/60439b5f2c48a39942669a18791ac246a673710e))
* stop the 4th assignee from vanishing in list and timeline views ([a408ede](https://github.com/aktasfatih/kanso/commit/a408eded49fa008feb111d06a81e8fa46088c19f))

# [0.34.0](https://github.com/aktasfatih/kanso/compare/v0.33.0...v0.34.0) (2026-09-18)


### Bug Fixes

* **card:** line the card reference up with its title instead of sitting above it ([3e92053](https://github.com/aktasfatih/kanso/commit/3e92053e22d2baf5453cd1e0b33303e9997c9250)), closes [#10523](https://github.com/aktasfatih/kanso/issues/10523)
* **public-share:** mark a shared tile whose description is only a picture ([c855129](https://github.com/aktasfatih/kanso/commit/c8551296078efb15a33e894b3165bc964123bb2a))
* **public-share:** show a readable text excerpt on public board tiles instead of raw markdown ([85a0f10](https://github.com/aktasfatih/kanso/commit/85a0f105998fe5c5688eb6c81f1ccc10235dee3d))
* **search:** pressing Escape now leaves the search box so board shortcuts work again ([49bf201](https://github.com/aktasfatih/kanso/commit/49bf2017f2cba6d90bfc5e5d742a7cbcb9f47dfc))
* **sharing:** show a card's description images on a public shared board ([78ffe50](https://github.com/aktasfatih/kanso/commit/78ffe506e6a6996cd1f0bac179abd95f3b416387)), closes [#152](https://github.com/aktasfatih/kanso/issues/152)


### Features

* **webhooks:** mirror GitHub issue label changes onto the linked cards ([9b90e9b](https://github.com/aktasfatih/kanso/commit/9b90e9bb1287cff730006aed8d828b606d6ae41c))

# [0.33.0](https://github.com/aktasfatih/kanso/compare/v0.32.1...v0.33.0) (2026-09-16)


### Bug Fixes

* **board-settings:** make the board name field use the whole row in normal text ([aeabc7b](https://github.com/aktasfatih/kanso/commit/aeabc7bf1e0061d182c0c9720355636bb0826719))
* **board:** clear leftover notifications when a deleted board is permanently removed ([b1d1748](https://github.com/aktasfatih/kanso/commit/b1d17484461bd25116d3f25b45afe349eb7685f8))
* **board:** rate-limit duplicating a board like every other whole-board write ([cf7045e](https://github.com/aktasfatih/kanso/commit/cf7045e8b795c39e92de496da3021ff4d3c1ac75))
* **board:** reach card templates while the board is grouped into swimlanes ([67dd8f3](https://github.com/aktasfatih/kanso/commit/67dd8f3ae919d309c38833a733f8cfa34a02fb45))
* **board:** reach the card template manager from list view ([ba6dbb9](https://github.com/aktasfatih/kanso/commit/ba6dbb9cae2b6afd45f54fdbe5ca6524f4757772))
* **card:** closing a card with the X while editing no longer freezes the board ([42c4122](https://github.com/aktasfatih/kanso/commit/42c4122a70ebc493e597b39c2d590e206890ee89)), closes [#146](https://github.com/aktasfatih/kanso/issues/146)
* **card:** keep large images inside the card description instead of overflowing it ([cfa5e8e](https://github.com/aktasfatih/kanso/commit/cfa5e8e058af0f503c62637fc986694562dab9e6)), closes [#147](https://github.com/aktasfatih/kanso/issues/147)
* **import:** rate-limit Deck and Trello imports like the other import paths ([36fea09](https://github.com/aktasfatih/kanso/commit/36fea09ed76fa1bdf45c5163c9d6cf063ddb286f))
* **import:** say that CSV adds cards to a board you already have, and drop the "coming soon" entry ([0fa134c](https://github.com/aktasfatih/kanso/commit/0fa134cf9e568cdb53f4411dd0df26b0ce227d82))
* say when an action was rate-limited instead of showing generic failure text ([3216f88](https://github.com/aktasfatih/kanso/commit/3216f8829c85712ec31b50c49f7d6f967e132c0d))
* show Kanso's own icon on servers whose ImageMagick can't read SVG ([87e6fd9](https://github.com/aktasfatih/kanso/commit/87e6fd95f82542426d2439c21ec9947d90461202))
* **trash:** clear a card's notifications when it is permanently deleted ([6462d0b](https://github.com/aktasfatih/kanso/commit/6462d0b53b0d79993f520f7afdc95972ebd066df)), closes [#10506](https://github.com/aktasfatih/kanso/issues/10506)


### Features

* **attachments:** attach a file you already have in Nextcloud Files to a card ([ccbb592](https://github.com/aktasfatih/kanso/commit/ccbb592fd1cf784dabdb6921307b9eaa454c8e06))
* **board:** edit a saved auto-archive rule's scope, condition and threshold ([1a41035](https://github.com/aktasfatih/kanso/commit/1a41035489c57f6cf882007582da3aabd37bcae8))
* **board:** select every card in a column from the column menu ([275dfac](https://github.com/aktasfatih/kanso/commit/275dfac4e9de2d6c94f88e1dc9b71c22205fbd2b))
* **sharing:** set an expiry date on a public board link ([8f4ba7a](https://github.com/aktasfatih/kanso/commit/8f4ba7a998d92aa57572e8868dcf8ba07e04e06b))


### Performance Improvements

* **views:** load Views in a fixed number of queries instead of one batch per board ([8e1117a](https://github.com/aktasfatih/kanso/commit/8e1117a55bfa337a7d4244f29a38659ccd16ca7a))

## [0.32.1](https://github.com/aktasfatih/kanso/compare/v0.32.0...v0.32.1) (2026-09-15)


### Bug Fixes

* make priority, type, due-date and error colours readable in light mode ([ed3520c](https://github.com/aktasfatih/kanso/commit/ed3520cefd591a2995479e046183e5583022515d)), closes [#10483](https://github.com/aktasfatih/kanso/issues/10483) [#136](https://github.com/aktasfatih/kanso/issues/136)
* show bullets and indentation on lists in saved card descriptions ([c2a8c18](https://github.com/aktasfatih/kanso/commit/c2a8c18072033c46fba9f1ec0d7c3e316c52dd58)), closes [#139](https://github.com/aktasfatih/kanso/issues/139)
* show checklist items and sub-cards when opening a card on a public board link ([6f75fe2](https://github.com/aktasfatih/kanso/commit/6f75fe27938ff5543e721fcccbf42b91d6b2b3ad)), closes [#135](https://github.com/aktasfatih/kanso/issues/135)

# [0.32.0](https://github.com/aktasfatih/kanso/compare/v0.31.0...v0.32.0) (2026-09-14)


### Bug Fixes

* **a11y:** make the card and timeline jumps instant when you ask for reduced motion ([e3dac7b](https://github.com/aktasfatih/kanso/commit/e3dac7b9174c317f8414d2011f09be442a1e840c)), closes [#10475](https://github.com/aktasfatih/kanso/issues/10475)
* **board:** stop the column archive action calling itself "archive all cards" ([4ebda61](https://github.com/aktasfatih/kanso/commit/4ebda61a2d9fffcebe8d119c43ca1aa46d7ad1fd))
* **bulk:** only report the cards a bulk archive or unarchive actually moved ([43cd530](https://github.com/aktasfatih/kanso/commit/43cd5300f09314e246b2d3a3b31ede61d27a92d1))
* **card:** let a truncated collaborator name be read on hover ([5ceb8b2](https://github.com/aktasfatih/kanso/commit/5ceb8b215547192d1d29c8b3d68ba009df018cf7)), closes [#10439](https://github.com/aktasfatih/kanso/issues/10439)
* **card:** show your chosen card layout right away instead of flashing the default ([f63713a](https://github.com/aktasfatih/kanso/commit/f63713a987575a9b749681052606bcae91dc786e))
* **public-share:** give a public board link a tab title of its own ([adbfeab](https://github.com/aktasfatih/kanso/commit/adbfeabb3b9d981f717e946d840d9aa6afb8dc2f))


### Features

* **attachments:** let an admin cap how much attachment storage the whole instance may use ([8c0f27c](https://github.com/aktasfatih/kanso/commit/8c0f27c12a0052aa5d177b4e6bcf0c1f2ca6ec28))

# [0.31.0](https://github.com/aktasfatih/kanso/compare/v0.30.0...v0.31.0) (2026-09-13)


### Bug Fixes

* **activity:** stop the change-log cleanup from leaving stray rows behind forever ([a26f5d2](https://github.com/aktasfatih/kanso/commit/a26f5d208b7c3530d3e35ee41bcc6834babd6dbc))
* **analytics:** show the board name and real column names when board statistics is opened from a bookmark ([61cc846](https://github.com/aktasfatih/kanso/commit/61cc8469706b92d4706e4216327e181f56696221)), closes [#125](https://github.com/aktasfatih/kanso/issues/125)
* **automations:** let an auto-archive rule be widened back to the whole board ([31fda98](https://github.com/aktasfatih/kanso/commit/31fda9803a82b32a598b4600261e0dc259b2d05d))
* **boards:** actually delete a deleted board instead of leaving its data behind forever ([ac01cd6](https://github.com/aktasfatih/kanso/commit/ac01cd6021d8adda9aaeefc05f9e76f55254749f))
* **board:** stop a selection of more than 100 cards from failing every bulk action ([eeb6ca9](https://github.com/aktasfatih/kanso/commit/eeb6ca9ebbf6788162ff9e33381047a704146d92)), closes [#10430](https://github.com/aktasfatih/kanso/issues/10430)
* **settings:** stop an unrelated setting change from clearing your default board ([11304dd](https://github.com/aktasfatih/kanso/commit/11304dd0918600cd971431566e70fa2e42e7e643))
* **ui:** stop the avatar tooltip from covering the collaborator's name ([8180373](https://github.com/aktasfatih/kanso/commit/81803739589de6602867e133076087a2733c9e08)), closes [#126](https://github.com/aktasfatih/kanso/issues/126) [#126](https://github.com/aktasfatih/kanso/issues/126)


### Features

* **board:** archive every card in a column from one menu entry ([fb89a30](https://github.com/aktasfatih/kanso/commit/fb89a3034af6ef38250ed6184a7bd87557aba2d8)), closes [#127](https://github.com/aktasfatih/kanso/issues/127)
* **cards:** add a setting to move the discussion below the card instead of beside it ([686faf5](https://github.com/aktasfatih/kanso/commit/686faf5c236c079fed964d9dd5d5f1e86755bec5))
* **ui:** name the board, card or list you are on in the browser tab title ([3f46915](https://github.com/aktasfatih/kanso/commit/3f469151ba2ace307519c034924c0da895850d4d)), closes [#125](https://github.com/aktasfatih/kanso/issues/125) [#125](https://github.com/aktasfatih/kanso/issues/125)

# [0.30.0](https://github.com/aktasfatih/kanso/compare/v0.29.0...v0.30.0) (2026-09-11)


### Bug Fixes

* **board:** refresh an open board when access, timers or repeats change behind it ([e5fca37](https://github.com/aktasfatih/kanso/commit/e5fca37d7fb5cb42ebdbdb89aba974b9b9f130e4)), closes [#updateTimers](https://github.com/aktasfatih/kanso/issues/updateTimers) [#updateRefetchInterval](https://github.com/aktasfatih/kanso/issues/updateRefetchInterval)
* **board:** stop showing a board once your access to it has been taken away ([8a4dea6](https://github.com/aktasfatih/kanso/commit/8a4dea60aa57d44fcafd0f5aefcb5ed2d7aeaa88))
* **import:** say whether a failed Deck import left anything behind ([a4e9f17](https://github.com/aktasfatih/kanso/commit/a4e9f172035fbdf4642a2976f093dbb4f9102221))
* **migration:** renumber the Deck-import ledger past the email-intake migrations ([b56863f](https://github.com/aktasfatih/kanso/commit/b56863f314f9e87bd3d3f9d7531cd22512dac02c)), closes [#10300](https://github.com/aktasfatih/kanso/issues/10300)
* **search:** don't reserve a meta line on a result that has nothing to show ([e6e4abc](https://github.com/aktasfatih/kanso/commit/e6e4abcdbebf15c2bd775c693b0c153d51878970))
* **security:** stop a public board link confirming whether any account exists ([7f40032](https://github.com/aktasfatih/kanso/commit/7f400328e932fa914c5ecdbd4c71e4dc632765b4)), closes [#10302](https://github.com/aktasfatih/kanso/issues/10302)
* **security:** stop the trash endpoints telling strangers that a card exists ([2f84e17](https://github.com/aktasfatih/kanso/commit/2f84e177f336cabd4512aa9361ae16f57d38021b))
* **ui:** stop bulk-action controls being cut off the screen on a phone ([d82cb49](https://github.com/aktasfatih/kanso/commit/d82cb49658338021de877967d34098229cb37268))


### Features

* **search:** show which column each search hit is in ([c651ef2](https://github.com/aktasfatih/kanso/commit/c651ef2ca53c3c8602bbc1f2586e3663c240fb0b)), closes [#122](https://github.com/aktasfatih/kanso/issues/122)
* **sub-cards:** list sub-cards one per row with their start and due dates ([c2898af](https://github.com/aktasfatih/kanso/commit/c2898afc6ba9990e9b6ab31e30129cd595538d33)), closes [#122](https://github.com/aktasfatih/kanso/issues/122) [#FFE7E7](https://github.com/aktasfatih/kanso/issues/FFE7E7) [#FFEEC5](https://github.com/aktasfatih/kanso/issues/FFEEC5)


### Performance Improvements

* **board:** stop re-downloading a board that has not changed ([6373057](https://github.com/aktasfatih/kanso/commit/6373057fbe3270f4da54fca598a57b1a838386af))

# [0.29.0](https://github.com/aktasfatih/kanso/compare/v0.28.0...v0.29.0) (2026-09-11)


### Features

* **attachments:** show when a file was attached and record attachment changes in Activity ([151927b](https://github.com/aktasfatih/kanso/commit/151927b758722cf8cc2468a82d4413c12d29a6c4)), closes [#119](https://github.com/aktasfatih/kanso/issues/119)

# [0.28.0](https://github.com/aktasfatih/kanso/compare/v0.27.0...v0.28.0) (2026-09-10)


### Bug Fixes

* **mail:** decide blocked mail-server addresses without depending on the PHP version ([0beb45e](https://github.com/aktasfatih/kanso/commit/0beb45eb9ed4851114a96ef031693f4d98d77e14))
* **mail:** let the email-intake booleans be nullable so Nextcloud 32 installs ([77a23ea](https://github.com/aktasfatih/kanso/commit/77a23ea34eed954d5950443639ccc3d0a7294b1b))
* **mail:** require the mailbox password again when the server or account changes ([b0da391](https://github.com/aktasfatih/kanso/commit/b0da391e6eab64499bca673d2f6fb7c2b663062e))


### Features

* **mail:** create cards by sending email to a board ([d7e4965](https://github.com/aktasfatih/kanso/commit/d7e49655a76db51d55e636cc6d16ca2c09ce44e7))

# [0.27.0](https://github.com/aktasfatih/kanso/compare/v0.26.0...v0.27.0) (2026-09-10)


### Bug Fixes

* **checklist:** stop a just-added step from losing its assignee on a slow connection ([e779f3a](https://github.com/aktasfatih/kanso/commit/e779f3a9dccc02b1cd348bb06a3e4c546f6e9f5f)), closes [#10284](https://github.com/aktasfatih/kanso/issues/10284)
* **checklist:** stop a just-added step from reappearing when you delete it on a slow connection ([327e2ba](https://github.com/aktasfatih/kanso/commit/327e2ba8b67c9e8322f31d526e52cf615827ed1b)), closes [#10285](https://github.com/aktasfatih/kanso/issues/10285)
* **comments:** keep a linked comment in view while the rest of the card loads ([d7bb6c0](https://github.com/aktasfatih/kanso/commit/d7bb6c0de88b2a2e0d100aafca1d9f606a44f64e))
* **import:** only board managers add new labels during a CSV import ([b46136f](https://github.com/aktasfatih/kanso/commit/b46136fb592769170aa8092740ec61569250bd5b))
* **import:** show what an import copied, and warn about anything it skipped ([9871ce0](https://github.com/aktasfatih/kanso/commit/9871ce004578cd5f1bf15f2da3aa2d0d4ffd36d6))
* **realtime:** keep boards on the fast 5s refresh until push proves it is really working ([672336e](https://github.com/aktasfatih/kanso/commit/672336ec8156f277cfd1a34c39ba513688b1975c))
* **realtime:** stop a closed board from ever leaving a poll loop behind ([98095dd](https://github.com/aktasfatih/kanso/commit/98095dd1aa7a5f30a30895437ed04e1c9443432e))
* **realtime:** stop polling a board for changes while its tab is in the background ([b63826a](https://github.com/aktasfatih/kanso/commit/b63826a2d0ad08aeb67b3a20c779ab99b79003f8))
* **recurrence:** keep a sub-day due-date lead time when editing a repeat rule ([5e86d08](https://github.com/aktasfatih/kanso/commit/5e86d0894742ba2ef886c701ee1cc2ef4b13384b))
* **security:** stop outsiders probing which reviews sit on a card ([87264bd](https://github.com/aktasfatih/kanso/commit/87264bdc443af8bb9dc481283f4f03e34a212e24)), closes [#10296](https://github.com/aktasfatih/kanso/issues/10296)
* **share:** show display names, not account login names, in public board text ([36523c7](https://github.com/aktasfatih/kanso/commit/36523c712c8f22b3db59d5ff75d7675266db8b0d)), closes [#10294](https://github.com/aktasfatih/kanso/issues/10294)
* **ui:** show a hover hint on every button in the multi-select action bar ([a50b67c](https://github.com/aktasfatih/kanso/commit/a50b67c99aeebbe0402c0429444f07e612f56eb0)), closes [#10275](https://github.com/aktasfatih/kanso/issues/10275)


### Features

* **boards:** let a board hide the checklist section like the other card sections ([e54af07](https://github.com/aktasfatih/kanso/commit/e54af0750ec5b2deeee432cdf920ac4c0812f582))

# [0.26.0](https://github.com/aktasfatih/kanso/compare/v0.25.0...v0.26.0) (2026-09-08)


### Bug Fixes

* keep a pull request link fresh when it was pasted as an issue URL ([f0184c3](https://github.com/aktasfatih/kanso/commit/f0184c3ba44903515ebe8cd06551270f8240b230))
* show a pull request's merged state as soon as the webhook reports it ([b9967ac](https://github.com/aktasfatih/kanso/commit/b9967ac17753c7ed9ca61360eeef3bdf6b8ddeca))


### Features

* explain in the webhook response why a delivery did not move a card ([e6f47b6](https://github.com/aktasfatih/kanso/commit/e6f47b6b3b68ca2b787ec4f012270bbd3746fa94)), closes [#3760](https://github.com/aktasfatih/kanso/issues/3760)
* move cards automatically from Forgejo pull request and issue events ([5300069](https://github.com/aktasfatih/kanso/commit/530006967b06193bb7b5d682a46f78cc2f06dbab))

# [0.25.0](https://github.com/aktasfatih/kanso/compare/v0.24.1...v0.25.0) (2026-09-06)


### Bug Fixes

* **checklist:** stop dropping the tick on an item you just added ([52c63d4](https://github.com/aktasfatih/kanso/commit/52c63d40c6b0b72a66e8ddc28f9a3d587bc7da70)), closes [#6175](https://github.com/aktasfatih/kanso/issues/6175)
* **editor:** remove the stray attributes the description editor put on its root element ([65cc721](https://github.com/aktasfatih/kanso/commit/65cc7218d963acd5c8d60a735e004e0d4f0fe768)), closes [#10186](https://github.com/aktasfatih/kanso/issues/10186)
* **recurrence:** reject a repeat whose months are too short for the day it starts on ([99ab925](https://github.com/aktasfatih/kanso/commit/99ab925b80d6201b5908e0666aaede49896e8522))
* **security:** cap a card's GitHub links and resolve Deck attachments by name only ([aaf4551](https://github.com/aktasfatih/kanso/commit/aaf45515041f8e0d4d7342c2740515d8eb73032e))
* **security:** rate-limit CSV import and file attachment uploads per user ([480c504](https://github.com/aktasfatih/kanso/commit/480c504e4538af4eb44dd5efb3cd2e300cbad3f6)), closes [#10145](https://github.com/aktasfatih/kanso/issues/10145)
* **ui:** a filter on a facet the board no longer offers can be cleared again ([f039f80](https://github.com/aktasfatih/kanso/commit/f039f805dffccf8d68edb8f34ae86fd854df375f)), closes [#10091](https://github.com/aktasfatih/kanso/issues/10091) [#10128](https://github.com/aktasfatih/kanso/issues/10128)
* **ui:** line the My Work pages up with the hub header instead of insetting them twice ([40005a4](https://github.com/aktasfatih/kanso/commit/40005a4812d4f988422fe8f39c5d938ad4aa7091))
* **ui:** stop long names being silently cut or rejected when you rename a view, project or column ([d5a1391](https://github.com/aktasfatih/kanso/commit/d5a139132d3a47324710ee5a2b98aba332e8ac1b))


### Features

* **mcp:** move a card to another board from an AI assistant ([f06c4da](https://github.com/aktasfatih/kanso/commit/f06c4da116c556ae89b900260d25af8836d27561))
* **mcp:** see your saved cross-board Views from an AI assistant ([a619606](https://github.com/aktasfatih/kanso/commit/a619606d588c6c499edc7e2c1284089e84839475))


### Performance Improvements

* **ics:** answer unchanged calendar-feed polls with a 304 instead of rebuilding the whole feed ([d1abaa2](https://github.com/aktasfatih/kanso/commit/d1abaa2bd7f20a86ca4cb2c7f51271bd83132cb2)), closes [#10145](https://github.com/aktasfatih/kanso/issues/10145)
* **search:** bound how much of a card description a search reads ([00446cf](https://github.com/aktasfatih/kanso/commit/00446cfebf82c1f6f40fdd428bc5c8e568f2a6d4))

## [0.24.1](https://github.com/aktasfatih/kanso/compare/v0.24.0...v0.24.1) (2026-09-05)


### Bug Fixes

* **activity:** stop repeating the date on activity entries older than a week ([e712672](https://github.com/aktasfatih/kanso/commit/e7126722bb53300730d2334f19a50becc3599fbc)), closes [#108](https://github.com/aktasfatih/kanso/issues/108)
* **card:** keep the editor open with your text when a title, step or comment edit fails ([475d366](https://github.com/aktasfatih/kanso/commit/475d3664b0cd8c6bf883ff5063a1e604b0807b0e))
* **card:** scroll the description editor into view on a phone so the keyboard cannot hide it ([a711559](https://github.com/aktasfatih/kanso/commit/a7115590b1a6e41837956089a0fb9a887c801d05)), closes [#10184](https://github.com/aktasfatih/kanso/issues/10184)
* **pwa:** stop offline board data from being shown to a different user on a shared device ([70a5456](https://github.com/aktasfatih/kanso/commit/70a54562aeb898de36473d965d93991d2d8257ba))
* **reminders:** stop due-date reminders for cards on archived or trashed boards ([ead8cb0](https://github.com/aktasfatih/kanso/commit/ead8cb057531b8a591fbd4601c11a204b7cbc0ba)), closes [#10127](https://github.com/aktasfatih/kanso/issues/10127)
* **reminders:** stop due-date reminders for cards saved as templates ([48ea27f](https://github.com/aktasfatih/kanso/commit/48ea27f4f1255bf9bf8cd747567f933046567977)), closes [#10180](https://github.com/aktasfatih/kanso/issues/10180)
* **reviews:** make review rows readable on a phone instead of crushing the title to one letter ([28292c3](https://github.com/aktasfatih/kanso/commit/28292c33d2142a34a8ae32ff20daa8eca520d930)), closes [#10183](https://github.com/aktasfatih/kanso/issues/10183)

# [0.24.0](https://github.com/aktasfatih/kanso/compare/v0.23.0...v0.24.0) (2026-09-04)


### Bug Fixes

* **appstore:** list Kanso under Office & text as well as Organization ([90bbb16](https://github.com/aktasfatih/kanso/commit/90bbb16b5b56946985216bdec3e666e15ecd1cf4))
* **cards:** cap how long a card description can be and how many mentions one save notifies ([c7a234f](https://github.com/aktasfatih/kanso/commit/c7a234f467f3ff0606858475b68e6212e299a5b0))
* **cards:** stop card title fields accepting more text than a title can hold ([2f772c9](https://github.com/aktasfatih/kanso/commit/2f772c939ebc9a1d4bb2ebc02213ca14bc4d72e9))
* **rebalance:** repair sort-key rebalance on SQLite and on Nextcloud 32.0.0-32.0.6 ([69cdd60](https://github.com/aktasfatih/kanso/commit/69cdd608f6053ec67129e8b49c2abb15cec17242)), closes [#10149](https://github.com/aktasfatih/kanso/issues/10149)


### Features

* **comments:** mark a discussion thread resolved to collapse it under the card ([2d6bbc1](https://github.com/aktasfatih/kanso/commit/2d6bbc166c11859dc5d025270bfb847cb7b83794))

# [0.23.0](https://github.com/aktasfatih/kanso/compare/v0.22.1...v0.23.0) (2026-09-03)


### Bug Fixes

* drop the leading zero from the activity time in 12-hour locales ([9714d87](https://github.com/aktasfatih/kanso/commit/9714d8748c573bf593dbb04e81276281c40e31dd))
* reject a per-second or per-minute repeat rule instead of hanging the request ([1a77d9a](https://github.com/aktasfatih/kanso/commit/1a77d9a6422af24c85c5765f60531083d54e6eac))
* reject a repeat rule that would hang the server instead of running it ([29d7fe8](https://github.com/aktasfatih/kanso/commit/29d7fe85f43210bf7d6ba50bf2bb7af751cc126f))
* reject a repeat rule with no frequency instead of hanging the request ([e5ccb39](https://github.com/aktasfatih/kanso/commit/e5ccb399731628fce0f774e094310ba063896ada))
* require Nextcloud 32 or newer, the oldest version Kanso actually runs on ([917e31d](https://github.com/aktasfatih/kanso/commit/917e31dbbc93dabad7a2a029af29b0cf7d84024f))
* show the exact date and time on every card activity entry ([1a2bdfb](https://github.com/aktasfatih/kanso/commit/1a2bdfba722689a672680d67e7e08d628e03bc2e)), closes [#103](https://github.com/aktasfatih/kanso/issues/103)


### Features

* **mcp:** expose the review-request API so agents can hand work to a human ([ddd2fb5](https://github.com/aktasfatih/kanso/commit/ddd2fb59f10fa49b4023c18be1463a11c6050be4))

## [0.22.1](https://github.com/aktasfatih/kanso/compare/v0.22.0...v0.22.1) (2026-09-02)


### Bug Fixes

* ask before leaving a card with unsaved description, title or comment text ([633c991](https://github.com/aktasfatih/kanso/commit/633c991b1279aa60091234d814f4ea7b57f93601))
* keep columns and checklist items in a stable order between reloads ([6729445](https://github.com/aktasfatih/kanso/commit/6729445cc8474083526eb94e2626caa167ab5895)), closes [#6148](https://github.com/aktasfatih/kanso/issues/6148)
* let touch users open the command palette from the More menu ([337409c](https://github.com/aktasfatih/kanso/commit/337409c3ac7305fe86c76feeda34fd988196a8cc)), closes [#10066](https://github.com/aktasfatih/kanso/issues/10066)
* stop archived boards from showing up in views, search and other lists ([d442d4f](https://github.com/aktasfatih/kanso/commit/d442d4f9c0194e38e3fe2d87a1eba176fa3c7ff1))
* stop Clear filters on a View from wiping the view's own saved filter ([05e1e02](https://github.com/aktasfatih/kanso/commit/05e1e0294385870fb0ea4a8083b48e3bc0913bc2)), closes [#10091](https://github.com/aktasfatih/kanso/issues/10091)
* stop the recurrence editor from wiping a custom repeat schedule on save ([f800a49](https://github.com/aktasfatih/kanso/commit/f800a4923d0897f41acf2d7ebeadd2e1b8888eab))


### Performance Improvements

* **views:** abort a superseded View feed refetch in the browser ([7c65a20](https://github.com/aktasfatih/kanso/commit/7c65a20f58ea4e9f00efd422b8e514358bd3482e)), closes [#10010](https://github.com/aktasfatih/kanso/issues/10010)

# [0.22.0](https://github.com/aktasfatih/kanso/compare/v0.21.0...v0.22.0) (2026-09-01)


### Bug Fixes

* **card:** show whether a card is archived with a checkbox in its menu ([05a3382](https://github.com/aktasfatih/kanso/commit/05a3382a384cf7224db4ff671cc337edac36bf84))
* **cards:** keep a card with unapproved reviews from being marked done by any route ([5685eac](https://github.com/aktasfatih/kanso/commit/5685eac07fccb6000cf4b3a8bfcede2625faa435)), closes [#10070](https://github.com/aktasfatih/kanso/issues/10070)
* **export:** include card attachments in board exports and scheduled backups ([415e51d](https://github.com/aktasfatih/kanso/commit/415e51d206a37de940b307db9914b6276503dcd5))
* **i18n:** show "5 projects" instead of "5 project", and count correctly in every language ([31aec89](https://github.com/aktasfatih/kanso/commit/31aec89321d373c957ba287960d6c387c6a8d53c))
* **import:** restore an exported board with its attachments ([78a040b](https://github.com/aktasfatih/kanso/commit/78a040b3bec80f896a68cf54944a6e3c4458e100)), closes [#10071](https://github.com/aktasfatih/kanso/issues/10071)
* **my-tasks:** make rows keyboard-usable and stop hiding the 200-task cap ([6354e3c](https://github.com/aktasfatih/kanso/commit/6354e3c95e484b2cb3d0873d4079b1fbc7d5e947))
* **views:** hide archived cards in views, with a filter to show them again ([f68f9bc](https://github.com/aktasfatih/kanso/commit/f68f9bc3dea49615f0489ba5f3cf04f4e9964a4a))


### Features

* **card:** find where an open card sits on the board, from its ⋯ menu ([f5a4829](https://github.com/aktasfatih/kanso/commit/f5a48299b9e8dc1bd56db69d612ee5230e45cae6))
* **card:** show the card's column in the breadcrumb, and change it from the status chip ([1cf28c0](https://github.com/aktasfatih/kanso/commit/1cf28c0d0026d12e6a6564386a38ff445b3f7321)), closes [#10064](https://github.com/aktasfatih/kanso/issues/10064)
* **mcp:** find cards by text from an AI assistant, across every board ([876e004](https://github.com/aktasfatih/kanso/commit/876e004ad75deae3c5ea9d078c1240ebbb3ea13f))
* **my-tasks:** show your recently completed tasks, on request ([37af7de](https://github.com/aktasfatih/kanso/commit/37af7de9ae97478908426cd9e3aedb601ec30fbf))

# [0.21.0](https://github.com/aktasfatih/kanso/compare/v0.20.0...v0.21.0) (2026-09-01)


### Bug Fixes

* **l10n:** correct three mislabelled German controls ([e8114b2](https://github.com/aktasfatih/kanso/commit/e8114b235b6ad881cbf63ef07a3eafb56343ce35))
* **l10n:** show the German interface in German again for 121 untranslated strings ([4ade32a](https://github.com/aktasfatih/kanso/commit/4ade32af7f1dea06fac9c441bf52b7f7144dc14e))
* **l10n:** use one consistent German word for each concept ([6f5340a](https://github.com/aktasfatih/kanso/commit/6f5340a92ae10d40f79e581e3e83e385f4ea0b9b))


### Features

* **l10n:** add a complete Brazilian Portuguese translation of the Kanso interface ([5235a49](https://github.com/aktasfatih/kanso/commit/5235a498da1cd9229dedebd863a1911f86f2826e))
* **l10n:** add a complete Dutch translation of the Kanso interface ([ea90ef7](https://github.com/aktasfatih/kanso/commit/ea90ef7a5a37cd0279e3268dd2eab2d13ef52f37))
* **l10n:** add a complete French translation of the Kanso interface ([cce0c1b](https://github.com/aktasfatih/kanso/commit/cce0c1b1bc190eff97bbab401fc65c8db9229fbb))
* **l10n:** add a complete Italian translation of the Kanso interface ([06ca4ac](https://github.com/aktasfatih/kanso/commit/06ca4acf35ac82ec21e43d05f5aaf2207227dd00))
* **l10n:** add a complete Polish translation of the Kanso interface ([af09dec](https://github.com/aktasfatih/kanso/commit/af09decf36f64fd6c6241357d03d7eccdc394ffa))
* **l10n:** add a complete Russian translation of the Kanso interface ([ca35b3c](https://github.com/aktasfatih/kanso/commit/ca35b3cb01fd924cc00d8fd6c8df1a4605c8f9c7))
* **l10n:** add a complete Simplified Chinese translation of the Kanso interface ([dc5df5d](https://github.com/aktasfatih/kanso/commit/dc5df5dd23c0105a36da2ce67d5e57f1b0ecfaea))
* **l10n:** add a complete Spanish translation of the Kanso interface ([012a9f4](https://github.com/aktasfatih/kanso/commit/012a9f47a76557e344ffcec49171ef4afd95f6c2))
* **l10n:** add a complete Turkish translation of the Kanso interface ([501a36a](https://github.com/aktasfatih/kanso/commit/501a36a50a51fb32cb8b45b2e7d3b2bb668e6410))

# [0.20.0](https://github.com/aktasfatih/kanso/compare/v0.19.1...v0.20.0) (2026-08-31)


### Bug Fixes

* a description edit can no longer be lost to a simultaneous save ([7015462](https://github.com/aktasfatih/kanso/commit/7015462b195bc1f80f9d92027bb13c421cc969fb))
* a rejected GitHub webhook delivery no longer blames your content type ([cec9c15](https://github.com/aktasfatih/kanso/commit/cec9c15bd13318d76eb6b8306e5551285b334989))
* an unreadable repeat schedule in an imported board is skipped, not stored ([24da3f3](https://github.com/aktasfatih/kanso/commit/24da3f32619eeeff212771f9d32ed82c1c598985))
* importing a board no longer fails on a repeat rule with no frequency ([5224209](https://github.com/aktasfatih/kanso/commit/5224209fb3bc1b9844fbe002bd2f7987a507be77))
* make the installable PWA load reliably ([6be4363](https://github.com/aktasfatih/kanso/commit/6be43638b27fd79db7aa0ab6bac11c85f5848ce8))
* pointing a repeat at another card now reschedules it from that card ([926fccb](https://github.com/aktasfatih/kanso/commit/926fccbacab889b20b78c9d79463206fbfb10d27))
* **recurrence:** a repeat set to stop after N times now actually stops ([634448d](https://github.com/aktasfatih/kanso/commit/634448d33ffe47307256135334817565bdbbed8b)), closes [#10002](https://github.com/aktasfatih/kanso/issues/10002)
* **recurrence:** explain what a repeating card's schedule anchors to ([644f11c](https://github.com/aktasfatih/kanso/commit/644f11ca0ed24b92d15ae1a770ee8afa7e5af4c5))
* render the app icon so the PWA can be installed ([2b58d0e](https://github.com/aktasfatih/kanso/commit/2b58d0eb6d28889b2badf5cb2a6a9d2aca177055))
* setting a repeat to end after N times now gives you N more cards ([c497667](https://github.com/aktasfatih/kanso/commit/c49766713e3b4bf05fd6480750521341562c83e9))
* tell you the GitHub webhook needs the JSON content type ([76e11ed](https://github.com/aktasfatih/kanso/commit/76e11edec9acf2cf699d505a1ec1757bb708ad1f))


### Features

* installable, offline-capable mobile PWA ([4410617](https://github.com/aktasfatih/kanso/commit/4410617962630e91003a1ecf54b146dbc0b35872))

## [0.19.1](https://github.com/aktasfatih/kanso/compare/v0.19.0...v0.19.1) (2026-08-30)


### Bug Fixes

* **board:** a failed card move keeps its explanation until you act again ([5f1e776](https://github.com/aktasfatih/kanso/commit/5f1e776a104dd78acd608bf73b277f5b05b38987))
* **board:** the done and priority keyboard shortcuts no longer fire for read-only members ([e73af17](https://github.com/aktasfatih/kanso/commit/e73af1760135e6b3a03530118b141f81b7120920))
* **board:** the error banner clears itself once the next action succeeds ([41a9637](https://github.com/aktasfatih/kanso/commit/41a963705985db9ea8afab0c4f4742476d52891f))
* hide column actions, Delete column and card drag from read-only members ([ff518ef](https://github.com/aktasfatih/kanso/commit/ff518efde915f1c87d1737cea042234e700bc7f3)), closes [#9897](https://github.com/aktasfatih/kanso/issues/9897)
* import a CSV into a long-lived column instead of failing with a rebalance error ([73005a1](https://github.com/aktasfatih/kanso/commit/73005a1712c334302f2a54a084902f4087f08aee)), closes [#6180](https://github.com/aktasfatih/kanso/issues/6180)
* keep numeric usernames in a View's assignee and owner filters ([da47cbc](https://github.com/aktasfatih/kanso/commit/da47cbc39e55557e4c2f7648b065bc1de73a0840))
* refresh Views and My Work when a checklist item or the priority shortcut changes a card ([c3df899](https://github.com/aktasfatih/kanso/commit/c3df8994dd78f5ac7c128e31a6118dd508d997cd))
* search every readable card when filtering a View, not just the first 5000 ([c50be5f](https://github.com/aktasfatih/kanso/commit/c50be5f72c9e3bbf347d808e006e27acc5470ec3))
* **views:** rapid edits in a card opened from a View refresh the feed once, not once per edit ([4d863df](https://github.com/aktasfatih/kanso/commit/4d863dfb754b8503d7c5137073b7ac29405066bf)), closes [#9981](https://github.com/aktasfatih/kanso/issues/9981)

# [0.19.0](https://github.com/aktasfatih/kanso/compare/v0.18.0...v0.19.0) (2026-08-28)


### Bug Fixes

* **deps:** bump the npm-production group across 1 directory with 7 updates ([e4df2ce](https://github.com/aktasfatih/kanso/commit/e4df2ce84039ae13c97919630a534954c8199ec1))


### Features

* create and manage repeating cards from the MCP server ([3d45141](https://github.com/aktasfatih/kanso/commit/3d451412fbdc5a034d03fbd86095ad10c27995b2))
* pin a repeating card's schedule to a chosen timezone ([c626083](https://github.com/aktasfatih/kanso/commit/c626083fe1e5d67c05912161774de2d5ddfe1c56))

# [0.18.0](https://github.com/aktasfatih/kanso/compare/v0.17.0...v0.18.0) (2026-08-28)


### Bug Fixes

* **board:** hide the add-card composer from members with read-only access ([d9744ec](https://github.com/aktasfatih/kanso/commit/d9744eccc49f8d6eb289e3af37f1008e51f3b554))
* **board:** stop offering "Add column" in views that have nowhere to put one ([44955a1](https://github.com/aktasfatih/kanso/commit/44955a10851694c1fca613e5f26c6b71202896b6))
* **mcp:** hide archived cards from the MCP board tool unless you ask for them ([0e30189](https://github.com/aktasfatih/kanso/commit/0e30189ad3032b6c0d6125e3ad77d82cfb9c4447))
* **timeline:** show the track, gridlines and bars for every row, not just the first screenful ([e8033f4](https://github.com/aktasfatih/kanso/commit/e8033f4f182a63889bb1f168eed46b0ada496fc0))
* **views:** show card edits in a view straight away instead of after a minute ([d475205](https://github.com/aktasfatih/kanso/commit/d475205f333bc6912ad452abe6797941601702db))


### Features

* **board:** drag a sub-card out of its parent to make it top-level again ([35e9153](https://github.com/aktasfatih/kanso/commit/35e9153e33cd6ec5d882415da646ae687387ab55))
* **card:** collapse the discussion panel to give a card the full width ([b6f395c](https://github.com/aktasfatih/kanso/commit/b6f395c6fdfd5096b2c665bece1462f7f46b63e3))
* **github:** link a pull request to a card by its card reference in the PR title ([3c00dce](https://github.com/aktasfatih/kanso/commit/3c00dceb80232bdb867ddb325dae6aae25a0edea))
* **list-view:** add a column without switching back to the board ([9fc0287](https://github.com/aktasfatih/kanso/commit/9fc02876dae00af4493f2875364ad9d7ad6641d4))
* **views:** sort a saved view by due date, priority, title, board or date ([5391145](https://github.com/aktasfatih/kanso/commit/539114561c79a99127ccb44069241786f11b2181))

# [0.17.0](https://github.com/aktasfatih/kanso/compare/v0.16.0...v0.17.0) (2026-08-27)


### Bug Fixes

* **appinfo:** make info.xml valid against the App Store schema ([d49a644](https://github.com/aktasfatih/kanso/commit/d49a644259c6e4e7a5d9374613cbe2014f94831e))
* **card:** editing a description no longer silently overwrites someone else ([9d34fca](https://github.com/aktasfatih/kanso/commit/9d34fca68f6feba89892ee9416b19af7ac8382de))
* **list-view:** allow dragging a card into an empty column in list view ([b5edae1](https://github.com/aktasfatih/kanso/commit/b5edae1640497f496a2ab1d4a4855eb9991d9481))


### Features

* **appinfo:** add German and French App Store summary and description ([ee53980](https://github.com/aktasfatih/kanso/commit/ee53980a25668bb9fe6ab0fd79a92163c782173f))
* **board:** drop a card onto another card's centre to make it a sub-card ([52a66e6](https://github.com/aktasfatih/kanso/commit/52a66e627ad1fecdd0c740ed1700ed25a9ed0305))
* **board:** let board managers hide card sections their team never uses ([125e1e6](https://github.com/aktasfatih/kanso/commit/125e1e689526e04dbbbddbb158ea57ea5733d251))
* **timeline:** draw blocking dependencies as arrows, flagging violated ones ([1594740](https://github.com/aktasfatih/kanso/commit/159474075b629caa5194fbf0635595daec9e93aa))

# [0.16.0](https://github.com/aktasfatih/kanso/compare/v0.15.0...v0.16.0) (2026-08-25)


### Bug Fixes

* add Fit mode to timeline so cards outside the default window are always reachable ([0f47093](https://github.com/aktasfatih/kanso/commit/0f470937554882e9b5e6c1d28ca0a26321ba84c5))
* give the card date popover room so its fields and repeat options fit ([6324eb9](https://github.com/aktasfatih/kanso/commit/6324eb90eed6ccc78708fae70991a20f30241f5d))
* harden the recurrence re-arm and the all-day date popover (review follow-up) ([9a8ff12](https://github.com/aktasfatih/kanso/commit/9a8ff123ad54bad16ed5ee474ff7b2fe9248ef98))
* import Deck boards that assign a label or member to a card twice ([0bd3d94](https://github.com/aktasfatih/kanso/commit/0bd3d9429ea39c6b22924bf006c8c7f374f534c3))
* keep the Timeline fast when a card spans a huge date range ([e15c6a0](https://github.com/aktasfatih/kanso/commit/e15c6a009c5e607fc9ec000596195d003f0cf47b))
* order card dates start-before-end and simplify all-day to a single date ([5156326](https://github.com/aktasfatih/kanso/commit/51563260acae8c4db337f281fbe2e82c3abe3ee6))
* prevent new or edited recurring cards from resetting their date immediately ([c7f5cce](https://github.com/aktasfatih/kanso/commit/c7f5ccefd2f5426180898250aa54c2319bff8f26)), closes [#80](https://github.com/aktasfatih/kanso/issues/80) [#65](https://github.com/aktasfatih/kanso/issues/65)
* update the card date/repeat tips to describe the window behaviour ([72578ac](https://github.com/aktasfatih/kanso/commit/72578acc8307f71f56c0fab1451daf63bf95ef57))


### Features

* editing a repeating card's start or end date re-points its schedule ([284d8da](https://github.com/aktasfatih/kanso/commit/284d8da7b9cd9a9a141f2a551b2d6310260fb635))
* explain the start date, due date and repeat fields with inline tips ([9b0e439](https://github.com/aktasfatih/kanso/commit/9b0e439979491a0f1e320323dd0eeb3bdd6c56ad))
* recurring cards slide their whole start–end date window forward ([4586c1f](https://github.com/aktasfatih/kanso/commit/4586c1faa5c6c5d72ba8ba35a008f67e0de4ca6b))
* reject an end date earlier than the start date ([1e2598c](https://github.com/aktasfatih/kanso/commit/1e2598c695fea31614c5922403e1a0fa4ff81a3d))
* rename the card's "Due date" to "End date" across the app ([f01950c](https://github.com/aktasfatih/kanso/commit/f01950c4e89fa4f4ab8b3b44d84f009976f7207d))


### Reverts

* rename the card's "Due date" to "End date" ([35e000b](https://github.com/aktasfatih/kanso/commit/35e000b343bf40dfc85e48385c646497d6f3c3db))

# [0.15.0](https://github.com/aktasfatih/kanso/compare/v0.14.0...v0.15.0) (2026-08-23)


### Bug Fixes

* clean up the recurring-card banner and delete prompt on the card view ([3e3ece6](https://github.com/aktasfatih/kanso/commit/3e3ece6c66b69b0e03ae7d1bb79f20b3ed1f3648))
* make list-view subtasks clearly indented with a nesting guide ([1c61d6e](https://github.com/aktasfatih/kanso/commit/1c61d6ead48893b4306e2d6b8b0d469cef88fada))
* reflect the timer-start automation in real time ([9868f69](https://github.com/aktasfatih/kanso/commit/9868f69f670a93a2fb05ae6763e9a86112e687cc))
* tidy the recurring-cards list in board settings ([faa0f89](https://github.com/aktasfatih/kanso/commit/faa0f89a34a4089890754e2456081181f64a070e))


### Features

* add a quick-add card composer to each column in the list view ([9f94d03](https://github.com/aktasfatih/kanso/commit/9f94d033a238e499ffbe1f8da8a559e19a6580a2))
* drag and drop cards to reorder and move them in the list view ([bffc664](https://github.com/aktasfatih/kanso/commit/bffc6645dc63e3df23a53add16bf2357b1667a00))
* open a recurring card straight from its rule in board settings ([ff35732](https://github.com/aktasfatih/kanso/commit/ff3573215dc4870c97fae19023e9d948bda05689))
* recurring-cards UX — reset/clone choice, source marker, rule editing, delete guard ([67bbdb7](https://github.com/aktasfatih/kanso/commit/67bbdb7da86dee6bc56d5e85c0f2851a12b27d5e))
* show a running-timer indicator on cards while the timer is active ([c959582](https://github.com/aktasfatih/kanso/commit/c959582eca6b2d1670ebfbf86313f0a8e1ab90b9))
* show subtasks as an indented, collapsible tree in the list view ([1566c0b](https://github.com/aktasfatih/kanso/commit/1566c0bc392217988127efe4eeb48e4875fe2f02))
* start and stop the card timer automatically when a card enters a column ([4aa41d2](https://github.com/aktasfatih/kanso/commit/4aa41d2783ac3ad964ab433c1f6fa2475dc836ee))

# [0.14.0](https://github.com/aktasfatih/kanso/compare/v0.13.0...v0.14.0) (2026-08-23)


### Bug Fixes

* add the missing space between the actor name and the change text in the card activity feed ([b530d38](https://github.com/aktasfatih/kanso/commit/b530d38cc069fa3f801b8d12114aeb72011e8560))
* clicking an [@mention](https://github.com/mention) in a card now opens that user's profile ([4860c0d](https://github.com/aktasfatih/kanso/commit/4860c0d1dad4cf38f2b1a996df8d82d1198d100e))
* markdown editor fills its width and the [@mention](https://github.com/mention) list follows the caret ([b524e02](https://github.com/aktasfatih/kanso/commit/b524e021c1d25bbf2d10cb1933e9469ee319d5b5))
* prevent Escape from closing the modal mid-description-edit and fix scroll-to-comment timing ([7d27c99](https://github.com/aktasfatih/kanso/commit/7d27c99f53864b30e0bf8f633244d2f9479f4e5d))
* recurring-card rule settings are legible in dark mode and show the correct next-run date ([807b899](https://github.com/aktasfatih/kanso/commit/807b8991f6407d8973697b2feb2660d36fc94329))
* reply to any comment in a card thread, not just the first ([7809ae1](https://github.com/aktasfatih/kanso/commit/7809ae1ad3a334bd4a723e129558d59f7e1237a9))
* restore image paste by registering the Image node in the Tiptap editor ([34142fc](https://github.com/aktasfatih/kanso/commit/34142fcb99060c524f77ae4486e2dbde1fee1f8a))


### Features

* add a toggleable formatting toolbar to the editor ([7e091b6](https://github.com/aktasfatih/kanso/commit/7e091b661ed8b2a5fa0c2936cde6468428d17ef6))
* app settings — show/hide sidebar sections (GH [#69](https://github.com/aktasfatih/kanso/issues/69), minimal slice) ([1c3195c](https://github.com/aktasfatih/kanso/commit/1c3195cec8edbba4bb07a11f09fc0a7c8311bfcf))
* fluid board column widths that fill wide screens (GH [#68](https://github.com/aktasfatih/kanso/issues/68)) ([9f8d047](https://github.com/aktasfatih/kanso/commit/9f8d047412ad656265123dba1936aa0705f3b4c3))
* granular card activity log — field-specific entries instead of "updated this card" (GH [#70](https://github.com/aktasfatih/kanso/issues/70)) ([56b3963](https://github.com/aktasfatih/kanso/commit/56b39639559d9f157910d1e7026d28038b85c81c))
* inline markdown (WYSIWYG) editor for card descriptions and comments ([ffdf400](https://github.com/aktasfatih/kanso/commit/ffdf40010db39c71fc2d75fc4fd42cd86fdc38eb))
* show the before/after diff for description edits in the card activity feed ([34e0c55](https://github.com/aktasfatih/kanso/commit/34e0c5592962fab24abdd7d9a892bd7225d06bd0))
* show what changed in the card activity feed (moves, labels, assignees, field values) ([f4348f5](https://github.com/aktasfatih/kanso/commit/f4348f521706a4bb95c3c5d9b2468aeb2a38ea1f))

# [0.13.0](https://github.com/aktasfatih/kanso/compare/v0.12.0...v0.13.0) (2026-08-21)


### Bug Fixes

* a deleted author's account id no longer shows on a public comment thread ([6f1448e](https://github.com/aktasfatih/kanso/commit/6f1448e528fcee7374b0a9d41d54007811b9ce10)), closes [#4079](https://github.com/aktasfatih/kanso/issues/4079)
* all-day due and start dates no longer show the previous day for users outside UTC ([c93749a](https://github.com/aktasfatih/kanso/commit/c93749ae8129a873bfd4284938f49a2139fefc24)), closes [#4122](https://github.com/aktasfatih/kanso/issues/4122)
* card dates save when you leave the field, not mid-typing ([#64](https://github.com/aktasfatih/kanso/issues/64)) ([d7f3e74](https://github.com/aktasfatih/kanso/commit/d7f3e74a01ff6bda83221a6edab3e230ade5c880)), closes [#4126](https://github.com/aktasfatih/kanso/issues/4126)
* green card badges stay legible in dark mode ([d9fda18](https://github.com/aktasfatih/kanso/commit/d9fda18106092ce15a1d57ef73cc5a381c901b15))
* green status pills are now legible in dark mode ([abca4f2](https://github.com/aktasfatih/kanso/commit/abca4f220ac1ead4443a0e3eccbd37d32ff0219e)), closes [#3fb950](https://github.com/aktasfatih/kanso/issues/3fb950)
* import boards with very large lists without a "rebalance_required" error ([ab3e09e](https://github.com/aktasfatih/kanso/commit/ab3e09e95ae8de49080a78c595a10cf7a3a24de2))
* keep card attribute popovers on-screen on mobile ([bc5799e](https://github.com/aktasfatih/kanso/commit/bc5799e3c735b4371e65edc40f57d1f509e6acbc)), closes [#4058](https://github.com/aktasfatih/kanso/issues/4058)
* keep the card view header readable on mobile ([828d7e2](https://github.com/aktasfatih/kanso/commit/828d7e232cc424e83e76dda85a60c5ab00ea617b)), closes [#60](https://github.com/aktasfatih/kanso/issues/60)
* on mobile, card attributes stay at the top and wrap instead of scrolling ([aed1708](https://github.com/aktasfatih/kanso/commit/aed17083b1cfad926924ef708949d58798efb118))
* priority, type and review chips stay legible in dark mode ([d4bf36f](https://github.com/aktasfatih/kanso/commit/d4bf36ffc9a201b90519e985394d2409062aa2b2)), closes [888/#7f8c8d](https://github.com/aktasfatih/kanso/issues/7f8c8d) [#e07b00](https://github.com/aktasfatih/kanso/issues/e07b00) [#e74c3c](https://github.com/aktasfatih/kanso/issues/e74c3c)
* put a space between the Discussion tab label and its comment count ([57e4c27](https://github.com/aktasfatih/kanso/commit/57e4c2784ae5b8edd34f6f8984e6093e36f464bb))
* recurring cards no longer spawn from a trashed template or lose the all-day flag ([38b23ca](https://github.com/aktasfatih/kanso/commit/38b23caf87120eef8adf2739736f35c56ee58802))
* stop recurring cards from duplicating when their schedule is edited ([3c0afa6](https://github.com/aktasfatih/kanso/commit/3c0afa69d8173bb3bc82c89589e4cfd67061e2bd)), closes [#4107](https://github.com/aktasfatih/kanso/issues/4107) [#65](https://github.com/aktasfatih/kanso/issues/65)
* stop recurring-card cron errors after permanently deleting a template card ([60a50e0](https://github.com/aktasfatih/kanso/commit/60a50e06cc5196e8aafb369e6bb63f2325331639))
* typing a date by keyboard in the card no longer drops digits or jumps the cursor ([c8edd11](https://github.com/aktasfatih/kanso/commit/c8edd113c9cf63acd05313795482eed42eddb709)), closes [#64](https://github.com/aktasfatih/kanso/issues/64)


### Features

* multi-select cards can now be marked done in one action ([adc7868](https://github.com/aktasfatih/kanso/commit/adc7868495d89bc66bbe5ffc80857b3273b52f0e))
* public links can now opt in to showing read-only comments ([a2e73a0](https://github.com/aktasfatih/kanso/commit/a2e73a0d134f18973c02903fac03c981093ea7b6))
* recurring cards now show a repeat icon on the board ([1948072](https://github.com/aktasfatih/kanso/commit/1948072a23e77cffa527cf2fcc7d56381ccf2acd)), closes [#4052](https://github.com/aktasfatih/kanso/issues/4052) [#61](https://github.com/aktasfatih/kanso/issues/61)
* the open card's due date now shows a repeat icon for recurring cards ([675968f](https://github.com/aktasfatih/kanso/commit/675968f35b1143ea3ba043c77b03bf3357cd0a84)), closes [#61](https://github.com/aktasfatih/kanso/issues/61)

# [0.12.0](https://github.com/aktasfatih/kanso/compare/v0.11.0...v0.12.0) (2026-08-20)


### Bug Fixes

* don't fetch card recurrence before the board id resolves ([ea4d1bb](https://github.com/aktasfatih/kanso/commit/ea4d1bb67d33860abb065175e1b51d22e58ed030)), closes [#3817](https://github.com/aktasfatih/kanso/issues/3817)
* **l10n:** translate analytics chart accessibility labels ([8c6213d](https://github.com/aktasfatih/kanso/commit/8c6213d7c12a4d032b3e9414e1abd3c2764daf91))
* let calendar clients toggle the visibility of a Kanso board calendar ([04d74fd](https://github.com/aktasfatih/kanso/commit/04d74fd071f6abd93a0e8643d31d5756f7dfa60e))
* move a card into its workflow column when you change its status ([5948bda](https://github.com/aktasfatih/kanso/commit/5948bdaa90fc1e7059f2d8684f63de4dbebce9a0)), closes [#54](https://github.com/aktasfatih/kanso/issues/54)
* show release notes on the Nextcloud app store ([8a787a4](https://github.com/aktasfatih/kanso/commit/8a787a40c7c111a1714000ec424f25ed900e0295)), closes [#57](https://github.com/aktasfatih/kanso/issues/57)


### Features

* choose which boards appear in your calendar ([d0bc743](https://github.com/aktasfatih/kanso/commit/d0bc743fe0a829db2fab9ebcb271b409e81be92f))
* **l10n:** translate the interface into your Nextcloud language, starting with German ([1d706a1](https://github.com/aktasfatih/kanso/commit/1d706a1d873e2ab04e9230f18b880753924c160e))
* make a card repeat straight from its due-date menu ([8c81d4f](https://github.com/aktasfatih/kanso/commit/8c81d4ffa44947e8573e4bad234f3e2cf5fb14fc)), closes [#55](https://github.com/aktasfatih/kanso/issues/55)
* show cards with due dates in your calendar and sync them to your phone ([407c6de](https://github.com/aktasfatih/kanso/commit/407c6deb465a316c7715a878abe6a8baddbc04ca))
* the card status control now offers the board's workflow columns as stages ([4ccd4a2](https://github.com/aktasfatih/kanso/commit/4ccd4a2c9b418bc5a5aeb5a2b83daeece91e1cff)), closes [#54](https://github.com/aktasfatih/kanso/issues/54)

# [0.11.0](https://github.com/aktasfatih/kanso/compare/v0.10.0...v0.11.0) (2026-08-19)


### Bug Fixes

* **board:** align colour swatches with their labels in the column options menu ([a86ebe0](https://github.com/aktasfatih/kanso/commit/a86ebe0f93d0ec22ccb69a3add126f70966abe46))
* **import:** bring over both kinds of Deck card attachment ([12a079b](https://github.com/aktasfatih/kanso/commit/12a079be336d1a4073fcfdd659e27c374efde14d))
* **public:** make shared board scroll and open cards for full details ([2fcbcd9](https://github.com/aktasfatih/kanso/commit/2fcbcd9053da2008c7081c5ff9e37befb474cc56))
* **views:** open cards in the View as an overlay and match board tiles ([ffd3c37](https://github.com/aktasfatih/kanso/commit/ffd3c378652c9e82067e985287b98e9032c561ec))


### Features

* **public:** richer read-only public card detail (cover, dates, estimate, markdown) ([a6f0c96](https://github.com/aktasfatih/kanso/commit/a6f0c96ac67ab0487d8f71931c17948934a87413))
* **views:** add a Kanban display that groups a saved View into columns ([3a936e3](https://github.com/aktasfatih/kanso/commit/3a936e30bb54bbcfa9b288e2070ab5f485fd9568))

# [0.10.0](https://github.com/aktasfatih/kanso/compare/v0.9.38...v0.10.0) (2026-08-19)


### Bug Fixes

* **views:** cap the cross-board Views feed and flag truncation ([0448650](https://github.com/aktasfatih/kanso/commit/0448650dfe4390f44b1d0814b86f808f180c82d1))


### Features

* **board:** quick-look preview follows keyboard selection ([acad1d0](https://github.com/aktasfatih/kanso/commit/acad1d01335f187ec870d7bdee2e86d2947d664b))
* **card:** reminder links scroll to and highlight the exact comment ([37ba244](https://github.com/aktasfatih/kanso/commit/37ba2441e91f0318109ed7e5015cbcebe7bf7084))
* **mcp:** add, toggle and list card checklist items over MCP ([b1d39e9](https://github.com/aktasfatih/kanso/commit/b1d39e941fce16e80dd57d3dc0b78dcfbb3c9b14))
* **mcp:** expose all card fields (status, type, visibility, cover) over MCP ([3935072](https://github.com/aktasfatih/kanso/commit/3935072af02b9545fa61eb05e1848632922ea781))
* **mcp:** list a board's assignable members to enable user assignment ([37f84d3](https://github.com/aktasfatih/kanso/commit/37f84d3660cf21dfaab584c53dd614d419a78f3a))
* **mcp:** manage card relations and subtask parents over MCP ([5363477](https://github.com/aktasfatih/kanso/commit/5363477b0da048ca8dea3d8a954f2b8c40eeeffd))
* **mcp:** read and post card comments over MCP ([d957141](https://github.com/aktasfatih/kanso/commit/d957141805778f20879be339b82d89c56db684a9))
* **nav:** add a help menu to file an issue or set up MCP ([bea4935](https://github.com/aktasfatih/kanso/commit/bea493542e8fdaf33da40482947fbf5c1d97aa85))

## [0.9.38](https://github.com/aktasfatih/kanso/compare/v0.9.37...v0.9.38) (2026-08-18)


### Bug Fixes

* **import:** survive long/edge-case titles in Deck import ([8b05072](https://github.com/aktasfatih/kanso/commit/8b05072834ec07024e8872b3b1d7a7055e604f95)), closes [#40](https://github.com/aktasfatih/kanso/issues/40)
* **ui:** legible error-red on card tiles in dark mode ([fa6d864](https://github.com/aktasfatih/kanso/commit/fa6d864f90ed86b72eac543cbd553b15fa0c5dd6)), closes [#40](https://github.com/aktasfatih/kanso/issues/40)

## [0.9.37] - 2026-08-17

### Added

- **Cross-board saved Views (phase 1: List & Timeline).** A *View* is a named saved
  filter that spans **every board you can read**. Create one from the **New view**
  entry in the left-nav *Views* section, then set its filter, **group-by** (Status,
  Priority, Assignee, Board, Type, Review, Due date, or Owner) and **display** (List
  or Timeline) and rename it in place from the view header (or from the nav's
  rename/delete). Views appear in a collapsible *Views* section in the left nav like
  your boards; opening one shows a board-like surface over the matching cards from
  all your boards at once. Views reuse the same filter engine as the board filter
  bar — including the full dimension set (labels, assignees, priority, type,
  estimate, owner, review state, due/start date, done, client status, blocked,
  checklist, sub-cards, and comments) — and only ever read boards you have access to,
  so a View never surfaces cards from a board you can't see. The same richer filter
  dimensions are now available on the board filter bar too. (Kanban display arrives
  in a later phase.)

### Added

- **Personal "Remind me" on cards and comments.** You can now set a private,
  one-shot reminder for yourself on a card — from the card's overflow menu or from
  a specific comment (the *Remind me* action in the comment's menu). Pick a preset
  (*Later today*, *Tomorrow*, *Next week*) or a custom date and time. At the chosen
  time you get a Nextcloud notification (bell + push) that deep-links to the card
  (and, for a comment reminder, carries the comment). Reminders are personal: only
  you see or receive yours, another member on the same card never does. Your pending
  reminders show on the card with a one-click cancel, firing happens once and catches
  up if the reminder is overdue, and a reminder on a card that has become invisible
  to you is silently skipped (no leak).
- **Open a card as a full page.** A card can now be viewed on its own full-width
  page at `/card/<id>` instead of only as a dialog overlay. An expand button in the
  card dialog's header switches to the full-page view, which shows a breadcrumb for
  the card's board and a *Back to board* affordance. The full page and the dialog
  render from the same component, so they behave identically — the existing
  click-a-card-to-open-a-dialog flow is unchanged.

### Changed

- **Progressive filter (toolbar redesign, phase 2).** The board *Filter* control is
  now a progressive drill-in popover instead of dumping every value at once:
  the top level lists the dimensions (Labels, Assignees, Priority, Type, Estimate,
  Due date, Status, Client status) each with an active-value summary and a count
  badge, and clicking one drills into only that dimension's values with a back
  arrow. Saved views (apply / save / delete a named view, plus *Default (no filter)*)
  now live inside the Filter control, so the separate *Saved* header button is gone
  — the toolbar is now just `[Display] [Filter] [⋯]`. Filtering behaviour, the
  shareable URL, and saved views are unchanged.

### Fixed

- **Clearing a Type, Estimate, or Client-status filter now cleans up the shareable
  URL.** Previously, clearing one of those filters left a stale `ft=`/`fe=`/`fw=`
  parameter dangling in the address bar (so a copied link still carried the removed
  filter). Clearing any filter dimension now strips its parameter from the URL.

## [0.9.36] - 2026-08-12

### Added

- **Sort a board by estimate.** The display-sort menu gains an *Estimate* option
  (shown on boards that have an estimation scale) — cards order by their position
  in the board's scale (so `13 > 8 > … > 2` and `XL > … > XS`, not string order),
  with unestimated cards last. View-only, per-user, like the other sorts.
- **Ascending / descending sort direction.** Every sort (Priority, Due date,
  Title, Estimate) now has an Ascending/Descending toggle in the sort menu, with a
  ↑/↓ indicator on the toolbar. Selecting a sort starts in its natural direction
  (urgent-first, soonest-first, A→Z, biggest-first); missing values (no due date /
  no estimate) always sort last regardless of direction. Persisted per user.
- **Filter a board by estimate.** The filter bar gains an *Estimate* facet: pick
  one or more scale tokens, or *Unestimated*, to narrow the board. Combines with
  the other filter dimensions and round-trips through the shareable URL and saved
  views.
- **"Default (no filter)" entry in the Saved-filters menu.** A one-click way back
  to the unfiltered board — an easy exit from an applied saved view or any ad-hoc
  filter.
- **Rename a board.** Board Settings → General now has a *Board name* field
  (managers only); saving updates the header, the app-navigation sidebar, the
  command palette and the boards grid live.
- **"Add column" moved into the ⋯ More menu.** The board no longer carries a
  persistent "Add stack" text box taking up a column of space; adding a column is
  now an action in the ⋯ menu that reveals a focused composer on demand (a
  brand-new empty board still shows an inline first-column prompt). The composer
  and the menu action are shown to editors only.

### Changed

- **Board toolbar consolidated behind a "Display" control.** How the board is
  arranged — view (Board / List / Timeline), Group by (swimlanes), Sort (+
  direction) and Density — now lives in a single *Display* popover instead of
  several separate toolbar menus. This declutters the header and
  makes it fit narrow / mobile widths without pushing controls off-screen; on a
  narrow header the back, Display and ⋯ buttons go icon-only and the search box
  collapses to a magnifier.
- **Importers no longer cap how many cards you can bring in.** The CSV /
  spreadsheet import row limit is raised from 2,000 to 200,000 and its file-size
  cap from 5 MiB to 64 MiB; the Deck and Trello whole-board import file-size caps
  go from 12 MiB to 32 MiB. The CSV importer now streams rows off the file one at
  a time instead of loading them all into memory, so peak memory tracks the file
  size rather than the card count. The remaining caps are generous backstops
  against a pathological upload, not a ceiling on a real board.

### Fixed

- **Downloading (and inline-previewing) card attachments no longer fails with a
  CSRF error.** The attachment `download` and `inline` endpoints are plain GET
  requests reached by a browser navigation / `<img>` load, which cannot carry a
  CSRF token — they now declare `NoCSRFRequired` (auth is still enforced by the
  session and board-read permission check), so attachments download and preview
  reliably again.
- **Sort / view / swimlane menus now show the active option and switch on one
  click.** The radio menus (Sort, board view mode, Swimlanes) previously rendered
  nothing as selected when reopened and needed a double click to change — they now
  highlight the current choice and switch with a single click.
- **Changing a board's estimation scale no longer strands card estimates.**
  Switching scales (or turning estimation off) now clears any card estimate that
  doesn't fit the new scale — previously an off-scale value (e.g. a Fibonacci `8`
  after a switch to T-shirt) lingered on the card and could neither be re-selected
  nor cleared. The board settings dialog warns how many cards are affected and
  asks to confirm before clearing.
- **My Work pages stay current without a manual reload.** My Tasks, My Reviews
  and Inbox now refresh when you change something (e.g. assign yourself a card),
  when you navigate to them, and on a live poll while the page is open —
  previously they could keep showing data from earlier in the session until a
  browser refresh.
- **Open cards update in realtime across tabs and sessions.** Edits to a card's
  title, description, comments or checklist now appear in an already-open card
  in another tab as the change arrives (near-instant when notify_push is
  available, on the delta poll otherwise), without overwriting an edit you have
  in progress.
- **Large CSV imports no longer fail with a sort-key overflow.** The CSV importer
  assigned each imported card a sort key by chaining `after()` off the previous
  one, which grew the key by a character every ~two dozen cards and overflowed the
  64-character `sort_key` column at roughly 2,000 rows — the hidden reason the row
  cap sat there. Imported cards now get a single bounded, evenly-spaced key block
  (new `SortKeyService::appendSequence`), so a block of any realistic size stays
  well within the column and preserves file order.

## [0.9.35] - 2026-08-09

Consolidates the 2026-08-09 sprint. Versions 0.9.32–0.9.34 were internal
per-feature version bumps on the release branch and were never published; their
changes all land here.

### Added

- **Card visibility: public / internal / private.** Every card now carries a
  visibility level. *Public* (the default, and the behavior of all existing
  cards) is visible to every board member; *internal* is visible only to the
  creator's side of the board (see member roles below) — symmetric, so a
  client-side internal card is equally hidden from the provider side, with no
  owner or manager backdoor; *private* is visible to its creator alone. The
  rule is enforced in SQL on every read path — board payload, delta sync,
  search, My Work dashboards, stats and tile counts, trash, export, duplicate,
  the public share snapshot and the calendar feed — and a hidden card behaves
  exactly like a missing one on card-addressed endpoints (404, never a 403
  existence oracle). Background emissions honour it too: due reminders,
  comment/mention fan-outs, watcher notifications, activity and webhook egress
  never reach (or name the card to) a user outside its visibility, stale bell
  entries stop rendering if a card narrows after they were queued, and
  deferred (stage-gated) review-request notifications re-check visibility at
  fire time.
- **Board member roles: internal vs external.** A board member is now shared
  in as either *internal* (your own team) or *external* (the client/partner
  side). The role feeds the internal card-visibility fence and freezes onto
  what each member creates, and can be changed later by a board manager.
- **Rich checklist steps.** A checklist item can now carry an assignee (with
  their board side frozen at assignment time), a due date with overdue
  styling, and a done-at stamp — plus a cross-board **My steps** feed
  (`/api/my-steps`) of every open step assigned to you, visibility-scoped like
  every other feed.
- **Derived "waiting on client" status.** A card with at least one open step
  parked on the external side shows a "waiting since …" chip on its tile and
  can be filtered on — computed live from step state, never stored, so it can
  not drift.
- **GitHub issue intake (opt-in).** The board's GitHub webhook can now react
  to issue events and — when explicitly enabled — auto-create a linked card
  when an issue opens, using the existing HMAC-verified endpoint. The webhook
  response body never names anything beyond public cards.
- **Board tile menu.** The boards grid tile gains a context menu: duplicate,
  export, archive and delete a board without opening it.
- **Per-board project chat link.** A board can carry a chat URL (Talk, Slack,
  …) surfaced as a toolbar deep-link button.
- **Admin setup check.** Nextcloud's admin overview now warns when background
  jobs run on AJAX cron or `overwrite.cli.url` is unset — both degrade
  reminders, recurrence and webhook delivery.

### Fixed

- **Public share snapshot queries are public-only end to end.** The anonymous
  board snapshot now restricts its label-association query to public cards in
  SQL (as the checklist counts already were) instead of fetching every card's
  labels and discarding the hidden ones in PHP.

## [0.9.31] - 2026-08-08

First tagged beta, published as a pre-built tarball on
[GitHub Releases](https://github.com/aktasfatih/kanso/releases/tag/v0.9.31).

### Added

- **Import cards from a CSV / spreadsheet.** The board-list Import menu now has a
  working "CSV file" entry (#3678): upload or paste a CSV, map its columns
  (title required; optional description, due date, comma-separated labels and
  assignees) with sensible header auto-detection, then add the rows as cards to a
  board and column you choose. Labels are matched-or-created on the target board;
  assignees are matched-or-dropped, filtered by READ so an import never
  references someone who cannot see the board. The whole import is a single
  all-or-nothing transaction (byte-capped before parsing, row-capped, long titles
  truncated), EDIT on the target board is required, and the cards append to the
  chosen stack with a single realtime push. This is the "add my spreadsheet of
  tasks to an existing board" case only — creating a whole new board from a CSV
  is out of scope (the Deck/Trello importers cover whole-board creation).
- **iCal / ICS calendar feed of card due dates.** A board manager can now expose
  a read-only calendar feed of the board's card due dates (Board settings →
  Automation → Calendar feed), subscribable in any calendar client (Nextcloud
  Calendar, Thunderbird, phone). It is OFF by default; enabling mints a long,
  unguessable token, and the feed URL is revocable (disable) and rotatable
  (rotate mints a fresh one, invalidating the old URL immediately). The feed is
  deliberately minimal: one event per card that has a due date, carrying only the
  card title, the due date (honouring the all-day flag) and a link back to the
  card — never descriptions, assignees or any other data, and never cards from
  another board. It is read-only (no write-back); full two-way CalDAV sync is a
  separate feature. The public feed endpoint is brute-force throttled so tokens
  can't be enumerated.

- **Public / read-only board share links.** A board manager can now mint a
  public, unauthenticated, read-only link to a whole board (Board settings →
  Automation → Public link). It is OFF by default; enabling mints a long,
  unguessable token, and the link is revocable (disable clears it) and rotatable
  (rotate mints a fresh one, invalidating the old link immediately). The public
  view is deliberately stripped: it shows only the board title, columns and
  per-card title, description, labels, due date, checklist progress, priority,
  status and human id — never assignees, comments, activity, members, owners or
  any other people/internal data. The public endpoints are brute-force throttled
  so tokens can't be enumerated.

- **File attachments on cards.** A card now has an Attachments section: upload a
  file (picker), see it listed with its name and size, download it, and delete it
  (EDIT-gated). Files are stored in Kanso's own app-data — not in anyone's
  personal Files — and served through a board-permission-gated endpoint (READ to
  view/download, EDIT to upload/delete). The on-disk name is server-generated
  (the client filename is kept only as a display label, so path traversal is
  impossible), uploads are size-capped, and downloads are always forced as an
  attachment with `nosniff` so an uploaded HTML/SVG can never render inline. The
  card detail payload carries an attachment count, and add/delete emit a
  change-log row so delta-sync and ETags stay correct.

- **Project discussion log (owner-only comments on a project).** The project page
  now carries a comment thread — post, edit, delete, with one-level replies and
  the same markdown toolbar + rendering as card comments. Because projects are
  owner-only (no sharing), it is a private per-owner log: every operation is
  owner-gated and there is no @mention/notify. New table `kanso_project_comments`
  and endpoints under `/api/projects/{id}/comments`.

- **Board export / import (full data portability).** Every board can be exported
  to a single Kanso JSON document (board settings → Export board) carrying its
  whole graph — stacks, cards, labels, review types, checklist items, comments
  (with threading), card↔label / assignee links, archive rules and recur rules.
  Uploading that file from the board list (Import → Kanso export) recreates the
  whole board with fresh ids under the importer, remapping every internal
  reference and preserving sort keys. The import is all-or-nothing, size-capped,
  and rejects unknown/future export versions. This is Kanso's own round-trippable
  format, distinct from the one-click Deck importer.

### Changed

- **Nextcloud 34 and PHP 8.3 support.** The supported range is now Nextcloud
  30–34 on PHP 8.2–8.3 (previously 30–32). Verified against `nextcloud:34`:
  clean install/upgrade, all migrations apply, full PHPUnit suite and the e2e
  smoke set pass on PHP 8.3, and realtime push (notify_push) works. Existing
  NC 30–33 installs are unaffected.

- **Cross-version install/migration CI matrix.** CI now boots a throwaway
  Nextcloud on every supported major (30, 31, 32, 33, 34) across SQLite and
  PostgreSQL — plus MariaDB on NC 34 — enables Kanso, runs `occ upgrade`, and
  asserts every migration applied and the schema was physically created (the
  check that guards against the class of migration bug where an over-long,
  default-named index silently creates zero tables). PHPUnit continues to run in
  the dedicated `unit-php` job across PHP 8.2 and 8.3; the full Playwright e2e
  suite continues to run on NC 34 + PostgreSQL only. The dev stack
  (`dev/setup.sh`) is now version/DB-parametrized via `NC_VERSION` and
  `KANSO_DB`.

### Fixed

- **Install on Nextcloud 30–32 (over-long primary-key names).** Several tables
  relied on the database's default-generated PRIMARY KEY name, which on NC 30–32
  can exceed Nextcloud's 23-character index-name limit and abort app install
  before any table is created (NC 33/34 relaxed the check, so this only affected
  older versions). Each affected table now declares an explicit short PK name.
  Surfaced by the new cross-version CI matrix. Existing installs are unaffected
  (the table-creation migrations are `hasTable`-guarded).

## [0.9.2] - 2026-08-01

### Changed

- **Faster "My tasks" and label deletion on large instances.** Added two
  hot-path database indexes: `kanso_card_assignees(participant, type)` so the
  cross-board assigned-cards dashboard query is a range seek instead of a full
  scan of the assignee table per user, and `kanso_card_labels(label_id)` so
  deleting a label targets its rows instead of full-scanning and lock-holding
  the label join table. Additive schema migration, no data changes.

## [0.9.1] - 2026-08-01

### Fixed

- **Recurring cards catch up on missed occurrences.** A delayed or downed cron
  now spawns one card per missed occurrence (e.g. a server off for three days
  backfills the three cards it owed), instead of a single card per run. Catch-up
  is bounded per run so a long-dormant rule can't flood a board; the remainder
  continue on the next run.
- **Recurring schedules are timezone-stable across DST.** A rule now carries an
  IANA timezone (defaulting to the owner's Nextcloud personal timezone, server
  default as fallback) and is expanded as floating wall-clock time (RFC 5545 /
  CalDAV): "daily at 09:00" fires 09:00 local on both sides of a daylight-saving
  transition. Existing rules with no timezone fall back to the server timezone.

## [0.9.0] - 2026-07-30

First public release. Targets Nextcloud 30–32 and PHP 8.2+.

### Added

- **Boards, stacks and cards** with instant, optimistic drag & drop. A card move
  is a single-row update backed by fractional sort keys, never a bulk renumber.
- **Large-board performance**: summary-only board payloads, `ETag` /
  `If-None-Match` caching, and virtualized columns that stay smooth past
  2,000+ cards.
- **Rich cards**: sanitized markdown descriptions, labels, due dates, assignees,
  priorities, checklists / sub-tasks, and parent ↔ child cards (a parent
  auto-completes when all its children are done).
- **Comments** with threaded replies, **@mentions**, and **watchers** on cards,
  comment threads, or a whole board.
- **Board sharing** with per-user and per-group access control.
- **Review workflow**: request a review, then approve or request changes;
  customizable review types (QA, Code, Legal, …); and an optional done-gate that
  blocks a card from leaving a review column until every review is approved.
- **My Work hub**: a cross-board view of My tasks (cards assigned to you),
  Reviews (waiting on you), and an Inbox of mentions and watched-card activity,
  filterable to a single board.
- **Projects**: cross-board card collections with markdown descriptions and
  per-project analytics.
- **Analytics** (per-board and per-project): velocity (cards/points per week with
  trend), cycle time (median/average days to done), throughput, plus breakdowns
  by stack, priority, assignee and label, and overdue / aging /
  checklist-progress signals.
- **Stack roles and WIP limits**: moving a card into an "in progress" column
  auto-starts it and a "done" column stamps it done; status can also be set
  directly on the card.
- **Recurring cards** on RRULE schedules and **auto-archive** rules for done
  cards.
- **Board, List and Timeline (Gantt) views**, remembered per user, plus a
  view-only display sort (by priority, due date or title) that preserves the
  manual drag order.
- **Command palette** (`Ctrl` / `Cmd` + `K`) and full-text search across cards
  and comments.
- **Trash with restore** and undo toasts for destructive actions.
- **GitHub links**: attach PRs/issues with live open/merged/closed badges and a
  ready-made `kanso-<id>` branch name, plus an HMAC-verified **GitHub webhook**
  that moves a card to your Review column when its PR opens and to Done when it
  merges.
- **Import from Deck**: one click copies a Deck board (stacks, cards, labels,
  assignees) into a new Kanso board you own, leaving your Deck boards untouched.
- **Realtime updates** via `notify_push` (High Performance Backend) when
  available, with an automatic light polling fallback everywhere else.

[Unreleased]: https://github.com/aktasfatih/kanso/compare/v0.9.36...HEAD
[0.9.36]: https://github.com/aktasfatih/kanso/compare/v0.9.31...v0.9.36
[0.9.31]: https://github.com/aktasfatih/kanso/compare/v0.9.2...v0.9.31
[0.9.2]: https://github.com/aktasfatih/kanso/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/aktasfatih/kanso/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/aktasfatih/kanso/releases/tag/v0.9.0
