<!--
SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<div
		class="board-view"
		:class="{ 'board-view--has-background': boardBackground }"
		:style="boardBackground ? { '--board-background': boardBackground } : {}">
		<!-- Header -->
		<div ref="headerRef" v-show="!relationPicking" class="board-view__header">
			<NcButton class="board-view__back" :aria-label="t('kanso', 'All boards')" @click="goBack">
				<template #icon>
					<ArrowLeftIcon :size="20" />
				</template>
				<template v-if="!isNarrow">{{ t('kanso', 'All boards') }}</template>
			</NcButton>
			<h1 v-if="boardData" class="board-view__title">
				<span
					v-if="boardData.board.color"
					class="board-view__color-dot"
					:style="{ background: boardData.board.color }" />
				<span class="board-view__title-text">{{ boardData.board.title }}</span>
			</h1>

			<!-- Board description (#173): what this board is for. Shown on demand in
			     a modal rather than as a strip under the title — a board blurb is
			     reference material, read when you join the board and rarely after,
			     so it must not cost board height on every visit. The button sits
			     next to the title (not in the ⋯ menu) so a board that HAS a note
			     says so; it is rendered only when there is one, so a board without
			     a description keeps exactly the toolbar it had. -->
			<NcButton
				v-if="boardDescription"
				class="board-view__description-btn"
				type="tertiary"
				:aria-label="t('kanso', 'What this board is for')"
				:title="descriptionTooltip"
				data-test="board-description-btn"
				@click="showDescription = true">
				<template #icon>
					<InformationOutlineIcon :size="20" />
				</template>
			</NcButton>
			<div v-else-if="isLoading" class="board-view__title-skeleton skeleton-text" />

			<!-- In-board search - scoped to the current board; only rendered once
			     the board payload is available so boardId is valid. -->
			<SearchBox
				v-if="boardData"
				ref="searchBoxRef"
				class="board-view__search"
				:board-id="props.id"
				:compact="isNarrow" />

			<!-- Display: one popover for HOW the board is arranged - view type,
			     grouping (swimlanes), sort and density (Linear-style). Replaces the
			     separate view/sort/density controls and the swimlanes section that used
			     to live in the more menu. Icon-only on a narrow header. -->
			<NcActions
				v-if="boardData"
				class="board-view__display-menu"
				:menu-name="isNarrow ? undefined : t('kanso', 'Display')"
				:aria-label="t('kanso', 'Display options')">
				<template #icon>
					<TuneVariantIcon :size="20" />
				</template>

				<NcActionCaption :name="t('kanso', 'View')" />
				<NcActionRadio :model-value="viewMode" value="board" name="kanso-viewmode" @update:model-value="setViewMode">
					{{ t('kanso', 'Board') }}
				</NcActionRadio>
				<NcActionRadio :model-value="viewMode" value="list" name="kanso-viewmode" @update:model-value="setViewMode">
					{{ t('kanso', 'List') }}
				</NcActionRadio>
				<NcActionRadio :model-value="viewMode" value="timeline" name="kanso-viewmode" @update:model-value="setViewMode">
					{{ t('kanso', 'Timeline') }}
				</NcActionRadio>

				<template v-if="viewMode === 'board'">
					<NcActionCaption :name="t('kanso', 'Group by')" />
					<NcActionRadio :model-value="swimlaneMode" value="none" name="kanso-swimlane" @update:model-value="setSwimlaneMode">
						{{ t('kanso', 'None') }}
					</NcActionRadio>
					<NcActionRadio :model-value="swimlaneMode" value="assignee" name="kanso-swimlane" @update:model-value="setSwimlaneMode">
						{{ t('kanso', 'Assignee') }}
					</NcActionRadio>
					<NcActionRadio :model-value="swimlaneMode" value="label" name="kanso-swimlane" @update:model-value="setSwimlaneMode">
						{{ t('kanso', 'Label') }}
					</NcActionRadio>
					<NcActionRadio :model-value="swimlaneMode" value="priority" name="kanso-swimlane" @update:model-value="setSwimlaneMode">
						{{ t('kanso', 'Priority') }}
					</NcActionRadio>
				</template>

				<NcActionCaption :name="t('kanso', 'Sort')" />
				<NcActionRadio :model-value="sortMode" value="manual" name="kanso-sort" @update:model-value="setSortMode">
					{{ t('kanso', 'Manual') }}
				</NcActionRadio>
				<NcActionRadio :model-value="sortMode" value="priority" name="kanso-sort" @update:model-value="setSortMode">
					{{ t('kanso', 'Priority') }}
				</NcActionRadio>
				<NcActionRadio :model-value="sortMode" value="due" name="kanso-sort" @update:model-value="setSortMode">
					{{ t('kanso', 'Due date') }}
				</NcActionRadio>
				<NcActionRadio :model-value="sortMode" value="title" name="kanso-sort" @update:model-value="setSortMode">
					{{ t('kanso', 'Title') }}
				</NcActionRadio>
				<NcActionRadio :model-value="sortMode" value="updated" name="kanso-sort" @update:model-value="setSortMode">
					{{ t('kanso', 'Last updated') }}
				</NcActionRadio>
				<NcActionRadio
					v-if="visibleEstimateScale !== 'none'"
					:model-value="sortMode"
					value="estimate"
					name="kanso-sort"
					@update:model-value="setSortMode">
					{{ t('kanso', 'Estimate') }}
				</NcActionRadio>
				<template v-if="sortMode !== 'manual'">
					<NcActionRadio :model-value="sortDir" value="asc" name="kanso-sort-dir" @update:model-value="setSortDir">
						{{ t('kanso', 'Ascending') }}
					</NcActionRadio>
					<NcActionRadio :model-value="sortDir" value="desc" name="kanso-sort-dir" @update:model-value="setSortDir">
						{{ t('kanso', 'Descending') }}
					</NcActionRadio>
				</template>

				<NcActionCaption :name="t('kanso', 'Density')" />
				<NcActionRadio :model-value="density" value="comfortable" name="kanso-density" @update:model-value="setDensity">
					{{ t('kanso', 'Comfortable') }}
				</NcActionRadio>
				<NcActionRadio :model-value="density" value="compact" name="kanso-density" @update:model-value="setDensity">
					{{ t('kanso', 'Compact') }}
				</NcActionRadio>
			</NcActions>



			<!-- Project chat (#3748): a plain deep link (typically a Talk room)
			     set in board settings (MANAGE); visible to every member when set.
			     NcButton renders an <a> with rel="nofollow noreferrer noopener"
			     when href is set; opens in a new tab. -->
			<NcButton
				v-if="boardChatUrl"
				class="board-view__chat-btn"
				type="tertiary"
				:href="boardChatUrl"
				target="_blank"
				:aria-label="t('kanso', 'Open project chat in a new tab')"
				:title="t('kanso', 'Project chat')"
				data-test="board-chat-btn">
				<template #icon>
					<ForumOutlineIcon :size="20" />
				</template>
			</NcButton>

			<!-- Composable filter bar (#3407) — labels / assignees / due / done /
			     priority, AND across dimensions & OR within, plus saved named views
			     (per-user NC config) and URL-query sharing. Generalizes the old
			     label/priority dropdown. Purely client-side over the summary payload. -->
			<BoardFilterBar
				v-if="boardData"
				class="board-view__filter-menu"
				:state="filterState"
				:labels="boardLabels"
				:participants="participantList"
				:saved-filters="savedFilters"
				:active-saved-name="activeSavedName"
				:estimate-tokens="visibleEstimateScale === 'none' ? [] : boardEstimateLabels(boardData?.board)"
				:icon-only="isNarrow"
				@save="handleSaveFilter"
				@apply-saved="handleApplySavedFilter"
				@delete-saved="handleDeleteSavedFilter" />
			<div v-if="filterError" class="board-view__filter-error">{{ filterError }}</div>

			<!-- Consolidated "More" overflow (variant 1a): the secondary board
			     actions live behind a single ⋯ menu so the toolbar reads as one
			     bar. Every action here stays fully reachable and keeps its handler,
			     permission gate, and any keyboard shortcut (e.g. the settings panel
			     is still toggled by its own control). Swimlanes (a view-only Board
			     grouping) are the radio group at the top; the rest are actions. -->
			<NcActions
				v-if="boardData"
				v-model:open="moreMenuOpen"
				class="board-view__more-menu"
				:menu-name="isNarrow ? undefined : t('kanso', 'More')"
				:aria-label="t('kanso', 'More board actions')">
				<template #icon>
					<DotsHorizontalIcon :size="20" />
				</template>

				<!-- Add column — moved off the board (was a persistent trailing input)
				     into this menu so the board stays uncluttered. Clicking reveals
				     (and focuses) the composer belonging to the active view (a text
				     INPUT here would strip the menu's role=menuitem semantics, so this
				     stays a plain action button). Offered only to editors AND only in
				     views that actually host a composer — `canAddColumn` derives both
				     from `addColumnTarget`, so the affordance can never be shown in a
				     view where clicking it would do nothing (#9856). -->

				<template v-if="canAddColumn">
					<NcActionButton
						class="board-view__add-column-btn"
						:close-after-click="true"
						@click="revealAddColumn">
						<template #icon>
							<PlusIcon :size="20" />
						</template>
						{{ t('kanso', 'Add column') }}
					</NcActionButton>
					<NcActionSeparator />
				</template>


				<!-- Command palette - the only OTHER way in is Ctrl/Cmd+K, which a
				     phone or tablet cannot press, so the feature was unreachable on
				     touch entirely (#10066). It lives here rather than in the header
				     because the overflow menu is already touch-reachable and costs the
				     header no width (it collapses at NARROW_HEADER_PX). The shortcut
				     keeps working unchanged. -->
				<NcActionButton
					class="board-view__palette-btn"
					:close-after-click="true"
					@click="showCommandPalette = true">
					<template #icon>
						<MagnifyIcon :size="20" />
					</template>
					{{ t('kanso', 'Open command palette') }}
				</NcActionButton>

				<!-- Archived cards page - only offered when ≥1 archived card. The
				     visible label already carries the count, so no separate aria-label
				     is set (that would override the accessible name). -->
				<NcActionButton
					v-if="archivedCards.length > 0"
					class="board-view__archived-btn"
					@click="goToArchived">
					<template #icon>
						<ArchiveIcon :size="20" />
					</template>
					{{ t('kanso', 'Archived cards ({count})', { count: archivedCards.length }) }}
				</NcActionButton>

				<!-- Watch / unwatch this board - subscribes to a "new card created"
				     notification. Uses the same eye icon as the card-level watcher:
				     eye-off (crossed) when watching, plain eye outline when not. -->
				<NcActionButton
					class="board-view__watch-btn"
					:aria-pressed="isBoardSubscribed ? 'true' : 'false'"
					@click="moreMenuOpen = false; toggleBoardWatch()">
					<template #icon>
						<EyeOffOutlineIcon v-if="isBoardSubscribed" :size="20" />
						<EyeOutlineIcon v-else :size="20" />
					</template>
					{{ isBoardSubscribed ? t('kanso', 'Unwatch board') : t('kanso', 'Watch board') }}
				</NcActionButton>

				<!-- Trash - opens the routed Trash page -->
				<NcActionButton
					class="board-view__trash-btn"
					@click="goToTrash">
					<template #icon>
						<DeleteIcon :size="20" />
					</template>
					{{ t('kanso', 'Deleted cards') }}
				</NcActionButton>

				<!-- Analytics - navigates to the board stats page -->
				<NcActionButton
					class="board-view__analytics-btn"
					@click="goToStats">
					<template #icon>
						<ChartBarIcon :size="20" />
					</template>
					{{ t('kanso', 'Board analytics') }}
				</NcActionButton>

				<!-- Every file attached anywhere on this board (#10670), so an
				     attachment is findable without opening each card in turn. -->
				<NcActionButton
					class="board-view__attachments-btn"
					@click="showBoardAttachments = true">
					<template #icon>
						<PaperclipIcon :size="20" />
					</template>
					{{ t('kanso', 'Board attachments') }}
				</NcActionButton>

				<!-- Multi-select mode toggle -->
				<NcActionButton
					class="board-view__multiselect-btn"
					:aria-pressed="bulk.selectionMode.value ? 'true' : 'false'"
					@click="moreMenuOpen = false; bulk.selectionMode.value ? bulk.exitMode() : bulk.enterMode()">
					<template #icon>
						<SelectMultipleIcon :size="20" />
					</template>
					{{ bulk.selectionMode.value ? t('kanso', 'Exit multi-select') : t('kanso', 'Select multiple cards') }}
				</NcActionButton>

				<NcActionSeparator />

				<!-- Settings - toggles the right-docked settings panel. Closing the
				     overflow menu first is required: the panel is a non-blocking
				     docked drawer, so a lingering menu popover would sit over it and
				     swallow clicks / Escape. -->
				<NcActionButton
					class="board-view__settings-btn"
					:aria-expanded="showSettings ? 'true' : 'false'"
					@click="toggleSettings">
					<template #icon>
						<CogIcon :size="20" />
					</template>
					{{ t('kanso', 'Board settings') }}
				</NcActionButton>
			</NcActions>
		</div>

		<!-- The board's description, on demand (#173). Read-only here; MANAGE users
		     get an Edit shortcut that hands them to board settings → General. -->
		<BoardDescriptionModal
			v-if="showDescription && boardData"
			:board-title="boardData.board.title"
			:description="boardDescription"
			:can-manage="canManageBoard"
			@edit="openSettingsOnDescription"
			@close="showDescription = false" />

		<!-- Board settings modal (Labels + Sharing tabs) -->
		<BoardSettingsModal
			v-if="showSettings && boardData"
			:suspended="relationPicking"
			ref="settingsPanelRef"
			:board-id="props.id"
			:initial-tab="settingsInitialTab"
			:labels="boardLabels"
			:review-types="boardData.reviewTypes ?? []"
			:card-fields="boardData.cardFields ?? []"
			:acl="boardData.acl ?? []"
			:permissions="boardData.permissions ?? 0"
			:participants="participantList"
			:current-user-id="currentUserId"
			:stacks="boardData.stacks ?? []"
			:cards="boardData.cards ?? []"
			@close="closeSettings"
			@leave="showSettings = false" />

		<!-- Card-template manager (#3634): view / edit / delete / unmark / create the
		     board's templates. Templates are hidden from the board, so this modal is
		     how they are found and managed. Opened from a column's "＋ From template"
		     menu. -->
		<ManageTemplatesModal
			v-if="showManageTemplates && boardData"
			:board-id="Number(props.id)"
			:can-edit="canEditBoard"
			:new-template-stack-id="firstStackId"
			@edit="openTemplateForEdit"
			@close="showManageTemplates = false" />

		<!-- Board-wide attachment list (#10670). Read-only: it lists every file the
		     viewer may see, opens the owning card, and downloads through the
		     existing per-card endpoint. -->
		<BoardAttachmentsModal
			v-if="showBoardAttachments && boardData"
			:board-id="Number(props.id)"
			@open-card="openCardFromAttachments"
			@close="showBoardAttachments = false" />

		<div v-if="relationPicking" class="relation-picker-banner" role="status" data-test="relation-picker-banner">
			<span>{{ t('kanso', 'Choose a card on this board to add a relation.') }}</span>
			<button type="button" data-test="relation-picker-cancel" @click="returnFromRelationPicker(null)">{{ t('kanso', 'Cancel') }}</button>
		</div>

		<!-- Announcements use unescaped translations and must remain text-bound. -->
		<div class="board-view__sr-only" aria-live="polite" role="status">
			{{ announceMessage }}
		</div>

		<!-- DnD / shortcut error banner -->
		<div v-if="moveError || shortcutError" class="board-view__move-error">
			{{ moveError || shortcutError }}
			<button class="board-view__move-error-dismiss" @click="dismissActionError">×</button>
		</div>

		<!-- Error - status-aware (#3662): a gone/forbidden board explains itself and
		     links back to the boards list; a transient failure offers a retry. -->
		<div v-if="isError" class="board-view__error">
			<p class="board-view__error-msg">{{ boardErrorMessage }}</p>
			<div class="board-view__error-actions">
				<NcButton v-if="!boardIsGoneOrForbidden" type="primary" @click="boardRefetch">
					{{ t('kanso', 'Retry') }}
				</NcButton>
				<NcButton :type="boardIsGoneOrForbidden ? 'primary' : 'tertiary'" @click="router.push({ name: 'board-list' })">
					{{ t('kanso', 'Go to boards') }}
				</NcButton>
			</div>
		</div>

		<!-- Stacks row (Board view). Kept mounted under v-show so its drag-and-drop
		     monitors stay attached when the List view is showing. -->
		<div v-show="relationPicking || (viewMode === 'board' && swimlaneMode === 'none')" ref="stacksWrapRef" class="board-view__stacks-wrap" @focusin="handleBoardFocus">
			<!-- Skeleton stacks on cold load -->
			<template v-if="isLoading">
				<div v-for="n in 3" :key="n" class="stack-skeleton">
					<div class="skeleton-text stack-skeleton__title" />
					<div v-for="m in 3" :key="m" class="skeleton-card" />
				</div>
			</template>

			<!-- Actual stacks (flat board - no swimlanes) -->
			<template v-else-if="boardData && (relationPicking || swimlaneMode === 'none')">
				<StackColumn
					v-for="stack in sortedStacks"
					:key="stack.id"
					:ref="(el) => registerColumnRef(stack.id, el)"
					:stack="stack"
					:cards="cardsForStack(stack.id)"
					:labels-by-id="labelsById"
					:projects-by-id="projectsById"
					:board-prefix="boardData.board.prefix"
					:new-cards-on-top="boardData.board.newCardsOnTop === true"
					:on-create-card="canEditBoard && !relationPicking ? handleCreateCard : null"
					:on-fetch-templates="canEditBoard && !relationPicking ? handleFetchTemplates : null"
					:on-create-from-template="canEditBoard && !relationPicking ? handleCreateFromTemplate : null"
					:on-manage-templates="canEditBoard && !relationPicking ? () => { showManageTemplates = true } : null"
					:on-delete-stack="canEditBoard && !relationPicking ? handleDeleteStack : null"
					:on-restore-stack="canEditBoard && !relationPicking ? handleRestoreStack : null"
					:on-archive-all-cards="canEditBoard && !relationPicking ? handleArchiveAllInStack : null"
					:on-select-all-cards="canEditBoard && !relationPicking ? handleSelectAllInStack : null"
					:on-unarchive-cards="canEditBoard && !relationPicking ? handleUnarchiveCards : null"
					:filter-active="!relationPicking && filterActive"
					:on-rename-stack="canEditBoard && !relationPicking ? handleRenameStack : null"
					:on-set-role="canEditBoard && !relationPicking ? handleSetRole : null"
					:on-set-wip="canEditBoard && !relationPicking ? handleSetWip : null"
					:on-set-color="canEditBoard && !relationPicking ? handleSetColor : null"
					:on-set-description="canEditBoard && !relationPicking ? handleSetDescription : null"
					:on-card-focus="(cardId) => { focusedCardId = cardId }"
					:on-card-hover="(cardId) => { hoveredCardId = cardId }"
					:selection-mode="relationPicking || bulk.selectionMode.value"
					:pick-mode="relationPicking"
					:pick-source-id="relationPicking ? relationPicker.sourceId : null"
					:selected-ids="relationPicking ? NO_SELECTED_CARDS : bulk.selected.value"
					:on-card-select="handleCardSelect"
					:collapsed="isStackCollapsed(stack.id)"
					:on-toggle-collapsed="toggleStackCollapsed"
					:revealed-card-id="revealedCardId"
					:compact="isCompact" />

				<!-- Column composer (#3413). No longer a PERSISTENT trailing input: it
				     appears only when revealed from the ⋯ More menu ("Add column"), or
				     as onboarding on a brand-new empty board so a fresh board isn't a
				     dead end. Editors only. Esc or an empty blur collapses it again.
				     Gated on being the active add-column target rather than on the view
				     conditions again (#9856), so it is never rendered — even hidden —
				     into a view that doesn't own it. -->
				<div
					v-if="!relationPicking && canEditBoard && addColumnTarget === 'track' && (showAddColumn || sortedStacks.length === 0)"
					class="add-stack add-stack--empty">
					<p v-if="sortedStacks.length === 0" class="add-stack__hint" data-test="empty-board-hint">
						{{ t('kanso', 'Start by adding a column, e.g. “To do”.') }}
					</p>
					<form @submit.prevent="submitNewStack">
						<input
							enterkeyhint="done"
							ref="addColumnInputRef"
							v-model="newStackTitle"
							class="add-stack__input"
							type="text"
							maxlength="100"
							:placeholder="t('kanso', 'Add column…')"
							:disabled="createStack.isPending.value"
							@keydown.enter="submitOnEnter($event, submitNewStack)"
							@keydown.esc.prevent="collapseAddColumn"
							@blur="onAddColumnBlur" />
						<p v-if="stackError" class="add-stack__error">{{ stackError }}</p>
					</form>
				</div>
			</template>
		</div>

		<!-- Swimlane (grouped) board: horizontal lanes, each holding the full
		     stacks row for the lane's cards. Its own vertical scroll region so
		     lanes stack top-to-bottom while each lane scrolls horizontally. -->
		<div
			v-show="!relationPicking && viewMode === 'board' && swimlaneMode !== 'none'"
			class="board-view__swimlanes-wrap">
			<template v-if="boardData && swimlaneMode !== 'none'">
				<SwimlaneRow
					v-for="lane in lanes"
					:key="lane.key"
					:lane="lane"
					:stacks="sortedStacks"
					:labels-by-id="labelsById"
					:projects-by-id="projectsById"
					:board-prefix="boardData.board.prefix"
					:register-column-ref="registerLaneColumnRef"
					:new-cards-on-top="boardData.board.newCardsOnTop === true"
					:on-create-card="canEditBoard ? handleCreateCard : null"
					:on-fetch-templates="canEditBoard ? handleFetchTemplates : null"
					:on-create-from-template="canEditBoard ? handleCreateFromTemplate : null"
					:on-manage-templates="canEditBoard ? () => { showManageTemplates = true } : null"
					:on-card-focus="(cardId) => { focusedCardId = cardId }"
					:on-card-hover="(cardId) => { hoveredCardId = cardId }"
					:collapsed-stacks="collapsedStacks"
					:on-toggle-collapsed="toggleStackCollapsed"
					:revealed-card-id="revealedCardId"
					:compact="isCompact" />
				<p v-if="lanes.length === 0" class="board-view__swimlanes-empty">
					{{ t('kanso', 'No cards to group.') }}
				</p>
			</template>
		</div>

		<!-- List view - a virtualized, stack-grouped table over the same filtered
		     cards. Read-oriented: rows open the card modal.

		     This binding list is the FULL BoardListView prop surface minus the
		     deliberate omissions named below — the list re-implements the column
		     composer, so a callback nobody re-binds here silently removes an
		     affordance the list already draws the UI for (#10503: the template
		     picker rendered while "Manage templates…" did not, because only two of
		     the three template callbacks were passed). When BoardListView gains a
		     prop, decide here, explicitly, whether the board's list view gets it,
		     and if not say why.

		     Deliberately NOT passed:
		     - groups — the cross-board Views row model (ViewPage.vue), where rows
		       are arbitrary groups with no stack behind them. A board drives the
		       list from stacks + cardsByStack instead, and passing both would make
		       groups win and drop every per-stack affordance.
		     - @open — only a surface that owns its own card-detail overlay handles
		       it (again ViewPage). Inside a board, a row opens the card-modal child
		       route, which is the deep-linkable behaviour we want here. -->
		<BoardListView
			v-if="!relationPicking && viewMode === 'list' && boardData"
			ref="listViewRef"
			:stacks="sortedStacks"
			:cards-by-stack="cardsByStack"
			:labels-by-id="labelsById"
			:board-prefix="boardData?.board?.prefix ?? ''"
			:board-id="props.id"
			:new-cards-on-top="boardData.board.newCardsOnTop === true"
			:on-create-card="canEditBoard ? handleCreateCard : null"
			:on-fetch-templates="canEditBoard ? handleFetchTemplates : null"
			:on-create-from-template="canEditBoard ? handleCreateFromTemplate : null"
			:on-manage-templates="canEditBoard ? () => { showManageTemplates = true } : null"
			:on-create-stack="canEditBoard ? handleCreateStack : null"
			:sort-mode="sortMode" />

		<!-- Timeline (Gantt) view - cards on a date axis by start→due. -->
		<BoardTimelineView
			v-if="!relationPicking && viewMode === 'timeline' && boardData"
			:cards="allVisibleCards"
			:stacks="sortedStacks"
			:cards-by-stack="cardsByStack"
			:board-prefix="boardData?.board?.prefix ?? ''"
			:can-edit="canEditBoard"
			:dependencies="boardData?.blocksEdges ?? NO_DEPENDENCIES"
			:board-id="props.id" />

		<!-- Keyboard shortcuts overlay -->
		<NcModal
			v-if="showShortcuts"
			:name="t('kanso', 'Keyboard shortcuts')"
			@close="showShortcuts = false">
			<div class="shortcuts-modal">
				<table class="shortcuts-modal__table">
					<tbody>
						<tr>
							<td class="shortcuts-modal__key"><kbd>↓</kbd> / <kbd>↑</kbd> · <kbd>j</kbd> / <kbd>k</kbd></td>
							<td>{{ t('kanso', 'Navigate cards up / down') }}</td>
						</tr>
						<tr>
							<td class="shortcuts-modal__key"><kbd>→</kbd> / <kbd>←</kbd> · <kbd>l</kbd> / <kbd>h</kbd></td>
							<td>{{ t('kanso', 'Move to next / previous stack') }}</td>
						</tr>
						<tr>
							<td class="shortcuts-modal__key"><kbd>n</kbd></td>
							<td>{{ t('kanso', 'Add new card in focused stack') }}</td>
						</tr>
						<tr>
							<td class="shortcuts-modal__key"><kbd>e</kbd></td>
							<td>{{ t('kanso', 'Open focused card') }}</td>
						</tr>
						<tr>
							<td class="shortcuts-modal__key"><kbd>Space</kbd></td>
							<td>{{ t('kanso', 'Quick preview of the hovered / focused card') }}</td>
						</tr>
						<tr v-if="canEditBoard && viewMode === 'board' && swimlaneMode === 'none'">
							<td class="shortcuts-modal__key"><kbd>x</kbd></td>
							<td>{{ t('kanso', 'Select or deselect the focused card') }}</td>
						</tr>
						<!-- The two shortcuts the handler now refuses for a read-only
						     member (#9978) — don't teach a viewer a key that is gated.
						     ('n' above stays listed: it is inert rather than refused,
						     since the composer it focuses isn't rendered for a viewer.) -->
						<tr v-if="canEditBoard">
							<td class="shortcuts-modal__key"><kbd>d</kbd></td>
							<td>{{ t('kanso', 'Toggle done on focused card') }}</td>
						</tr>
						<tr v-if="canEditBoard">
							<td class="shortcuts-modal__key"><kbd>0</kbd>–<kbd>4</kbd></td>
							<td>{{ t('kanso', 'Set priority on focused card (0=None, 1=Low … 4=Urgent)') }}</td>
						</tr>
						<tr>
							<td class="shortcuts-modal__key"><kbd>?</kbd></td>
							<td>{{ t('kanso', 'Show / hide this shortcuts overlay') }}</td>
						</tr>
						<tr>
							<td class="shortcuts-modal__key"><kbd>/</kbd></td>
							<td>{{ t('kanso', 'Focus search') }}</td>
						</tr>
						<tr>
							<td class="shortcuts-modal__key"><kbd>Ctrl</kbd>+<kbd>K</kbd></td>
							<td>{{ t('kanso', 'Open command palette') }}</td>
						</tr>
					</tbody>
				</table>
			</div>
		</NcModal>

		<!-- Quick-look card preview (Space on a hovered/focused card).
		     A transparent backdrop captures click-away; the panel itself is
		     read-only and dismisses on Escape / Space / mouse-leave. -->
		<template v-if="previewCard">
			<div class="card-preview-backdrop" @click="closePreview" />
			<CardPreview
				:card="previewCard"
				:labels-by-id="labelsById"
				:board-prefix="boardData?.board?.prefix ?? ''"
				:participants="participantList"
				:anchor-rect="previewAnchorRect"
				@close="closePreview"
				@open="openPreviewCard" />
		</template>

		<!-- Child route: CardModal renders over this view -->
		<router-view />

		<!-- Bulk action bar - shown when multi-select mode is active -->
		<BulkActionBar
			v-if="bulk.selectionMode.value && !relationPicking"
			:count="bulk.selectedCount.value"
			:stacks="sortedStacks"
			:labels="boardLabels"
			:participants="participantList"
			:applying="bulk.applying.value"
			@move="onBulkMove"
			@add-label="onBulkAddLabel"
			@remove-label="onBulkRemoveLabel"
			@assign="onBulkAssign"
			@set-due="onBulkSetDue"
			@set-status="onBulkSetStatus"
			@archive="onBulkArchive"
			@delete="onBulkDelete"
			@copy-ids="onBulkCopyIds"
			@close="bulk.exitMode()" />

		<!-- One-time keyboard-shortcut discoverability hint (#3413): a subtle,
		     dismissible nudge shown once after the user first opens a board.
		     Dismissal is persisted per user (settings key), so it stays hidden. -->
		<div
			v-if="showShortcutsHint && boardData"
			class="board-view__shortcuts-hint"
			data-test="shortcuts-hint"
			role="status">
			<button
				class="board-view__shortcuts-hint-open"
				data-test="shortcuts-hint-open"
				@click="openShortcutsFromHint">
				{{ t('kanso', 'Tip: press ? for keyboard shortcuts') }}
			</button>
			<button
				class="board-view__shortcuts-hint-dismiss"
				:aria-label="t('kanso', 'Dismiss')"
				data-test="shortcuts-hint-dismiss"
				@click="dismissShortcutsHint">×</button>
		</div>
	</div>
</template>

<script setup>
import { submitOnEnter } from '../utils/keyboard.js'
import { ref, computed, inject, provide, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { translate as t, translatePlural as n } from '@nextcloud/l10n'
import { showError, showSuccess, showWarning } from '@nextcloud/dialogs'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcModal from '@nextcloud/vue/components/NcModal'
import NcActions from '@nextcloud/vue/components/NcActions'
import NcActionRadio from '@nextcloud/vue/components/NcActionRadio'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import NcActionCaption from '@nextcloud/vue/components/NcActionCaption'
import NcActionSeparator from '@nextcloud/vue/components/NcActionSeparator'
import ArrowLeftIcon from 'vue-material-design-icons/ArrowLeft.vue'
import DotsHorizontalIcon from 'vue-material-design-icons/DotsHorizontal.vue'
import MagnifyIcon from 'vue-material-design-icons/Magnify.vue'
import TuneVariantIcon from 'vue-material-design-icons/TuneVariant.vue'
import PlusIcon from 'vue-material-design-icons/Plus.vue'
import CogIcon from 'vue-material-design-icons/Cog.vue'
import ArchiveIcon from 'vue-material-design-icons/Archive.vue'
import DeleteIcon from 'vue-material-design-icons/Delete.vue'
import EyeOutlineIcon from 'vue-material-design-icons/EyeOutline.vue'
import EyeOffOutlineIcon from 'vue-material-design-icons/EyeOffOutline.vue'
import ViewColumnIcon from 'vue-material-design-icons/ViewColumn.vue'
import FormatListBulletedIcon from 'vue-material-design-icons/FormatListBulleted.vue'
import SortIcon from 'vue-material-design-icons/Sort.vue'
import ViewCompactIcon from 'vue-material-design-icons/ViewCompact.vue'
import ViewAgendaIcon from 'vue-material-design-icons/ViewAgenda.vue'
import ChartTimelineIcon from 'vue-material-design-icons/ChartTimeline.vue'
import ChartBarIcon from 'vue-material-design-icons/ChartBar.vue'
import SelectMultipleIcon from 'vue-material-design-icons/SelectMultiple.vue'
import PaperclipIcon from 'vue-material-design-icons/Paperclip.vue'
import InformationOutlineIcon from 'vue-material-design-icons/InformationOutline.vue'
import ForumOutlineIcon from 'vue-material-design-icons/ForumOutline.vue'
import StackColumn from '../components/StackColumn.vue'
import BulkActionBar from '../components/BulkActionBar.vue'
import { humanId } from '../services/humanId.js'
import { useBulkSelect } from '../composables/useBulkSelect.js'
import SwimlaneRow from '../components/SwimlaneRow.vue'
import { buildLanes, SWIMLANE_MODES } from '../composables/useSwimlanes.js'
import BoardListView from '../components/BoardListView.vue'
import BoardTimelineView from '../components/BoardTimelineView.vue'
import SearchBox from '../components/SearchBox.vue'
import BoardFilterBar from '../components/BoardFilterBar.vue'
import {
	createFilterState,
	serializeFilter,
	applyFilter,
	makePredicate,
	filterToQuery,
	FILTER_QUERY_KEYS,
	queryToFilter,
	filterIsEmpty,
	canonicalFilter,
} from '../composables/useBoardFilters.js'
import { useSavedFilters } from '../composables/useSavedFilters.js'
import BoardSettingsModal from '../components/BoardSettingsModal.vue'
import ManageTemplatesModal from '../components/ManageTemplatesModal.vue'
import BoardAttachmentsModal from '../components/BoardAttachmentsModal.vue'
import BoardDescriptionModal from '../components/BoardDescriptionModal.vue'
import { COMMAND_PALETTE_OPEN } from '../services/commandPalette.js'
import CardPreview from '../components/CardPreview.vue'
import { useBoard } from '../composables/useBoard.js'
import { usePageTitle } from '../composables/usePageTitle.js'
import { useBoardSubscription } from '../composables/useBoardSubscription.js'
import { boardQueryKey, invalidateCrossBoardFeeds } from '../composables/queryKeys.js'
import { useAssignees } from '../composables/useAssignees.js'
import { useCardMove } from '../composables/useCardMove.js'
import { useCardHierarchy } from '../composables/useCardHierarchy.js'
import { provideAnnouncer } from '../composables/useAnnouncer.js'
import { useQueryClient } from '@tanstack/vue-query'
import { apiAnswerStatus } from '../services/apiErrors.js'
import { cssColor } from '../services/color.js'
import { flattenMarkdown } from '../services/markdown.js'
import { boardEstimateLabels, boardEstimateValue } from '../services/estimateScales.js'
import { backgroundCss } from '../services/backgrounds.js'
import { initial, between, after, before } from '../services/sortKey.js'
import { updateCard as apiUpdateCard, moveStack as apiMoveStack, fetchCardTemplates as apiFetchCardTemplates, createCardFromTemplate as apiCreateCardFromTemplate, getSettings, updateSettings } from '../services/api.js'
import { monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter'
import { extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge'
import { autoScrollForElements } from '@atlaskit/pragmatic-drag-and-drop-auto-scroll/element'
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine'
import { NEST_ENABLED, REORDER_ENABLED } from '../services/cardNesting.js'
import { CARD_FEATURES, normalizeCardFeatures } from '../services/cardFeatures.js'
import { BOARD_CAN_EDIT } from '../services/boardPermissions.js'
import { relationPicker, finishRelationPick, clearRelationPick } from '../services/relationPicker.js'

// Stable identity for the "no dependency edges yet" case (#5896): a fresh `[]`
// in the template would be a new prop value on every render while the board
// loads, invalidating the timeline's arrow geometry each time.
const NO_DEPENDENCIES = []
const NO_SELECTED_CARDS = new Set()

const props = defineProps({
	id: {
		type: String,
		required: true,
	},
})

const router = useRouter()
const route = useRoute()
const relationPicking = computed(() => relationPicker.value?.phase === 'selecting'
	&& relationPicker.value.boardId === String(props.id) && route.name === 'board')

async function returnFromRelationPicker(targetId) {
	const session = relationPicker.value
	if (!relationPicking.value || !session) return
	if (targetId != null && (Number(targetId) === session.sourceId
		|| !(boardData.value?.cards ?? []).some((card) => Number(card.id) === Number(targetId) && !card.archived))) return
	finishRelationPick(targetId == null ? session.previousTargetId : Number(targetId))
	const failure = await router.push(session.originPath)
	if (failure) clearRelationPick()
}

watch(() => [route.name, route.params.id], ([name, id]) => {
	const session = relationPicker.value
	if (session?.phase === 'selecting' && (name !== 'board' || String(id) !== session.boardId)) clearRelationPick()
})
const queryClient = useQueryClient()
const boardId = computed(() => props.id)
const bulk = useBulkSelect(boardId, queryClient)

// View mode (Board columns / List table / Timeline), persisted per board per user.
const VIEW_MODES = ['board', 'list', 'timeline']
const viewMode = ref('board')
try {
	const saved = localStorage.getItem(`kanso.viewMode.${props.id}`)
	if (saved && VIEW_MODES.includes(saved)) viewMode.value = saved
} catch (e) { /* localStorage unavailable - default to board */ }
function setViewMode(mode) {
	viewMode.value = mode
	try {
		localStorage.setItem(`kanso.viewMode.${props.id}`, mode)
	} catch (e) { /* ignore persistence failure */ }
}
const viewModeLabel = computed(() => ({
	board: t('kanso', 'Board'),
	list: t('kanso', 'List'),
	timeline: t('kanso', 'Timeline'),
}[viewMode.value] ?? t('kanso', 'Board')))

// Display sort - a VIEW-ONLY reorder of how cards render within each stack. Never
// rewrites sort keys; 'manual' is the persisted fractional order. Persisted per
// board per user. While a non-manual sort is active, a card drop can change the
// card's column but never its place in the manual order.
const SORT_MODES = ['manual', 'priority', 'due', 'title', 'updated', 'estimate']
// Each non-manual mode has a "natural" default direction (the intuitive first
// orientation): priority urgent-first, due soonest-first, title A→Z, estimate
// biggest-first. Selecting a mode resets to its natural direction; the user can
// then flip it. 'manual' has no direction (it IS the persisted fractional order).
const NATURAL_SORT_DIR = { priority: 'desc', due: 'asc', title: 'asc', updated: 'desc', estimate: 'desc' }
const storedSortMode = ref('manual')
// A saved estimate sort falls back to manual while the board hides estimates.
const sortMode = computed(() => (storedSortMode.value === 'estimate' && visibleEstimateScale.value === 'none'
	? 'manual'
	: storedSortMode.value))
const sortDir = ref('asc')
try {
	const saved = localStorage.getItem(`kanso.sortMode.${props.id}`)
	if (saved && SORT_MODES.includes(saved)) storedSortMode.value = saved
} catch (e) { /* default to manual */ }
try {
	const savedDir = localStorage.getItem(`kanso.sortDir.${props.id}`)
	sortDir.value = (savedDir === 'asc' || savedDir === 'desc')
		? savedDir
		: (NATURAL_SORT_DIR[storedSortMode.value] ?? 'asc')
} catch (e) { sortDir.value = NATURAL_SORT_DIR[storedSortMode.value] ?? 'asc' }
function setSortMode(mode) {
	storedSortMode.value = mode
	try {
		localStorage.setItem(`kanso.sortMode.${props.id}`, mode)
	} catch (e) { /* ignore persistence failure */ }
	// Selecting a mode resets to its natural direction (Title → A→Z, etc.).
	if (mode !== 'manual') setSortDir(NATURAL_SORT_DIR[mode] ?? 'asc')
}
function setSortDir(dir) {
	sortDir.value = dir
	try {
		localStorage.setItem(`kanso.sortDir.${props.id}`, dir)
	} catch (e) { /* ignore persistence failure */ }
}
const sortModeLabel = computed(() => ({
	manual: t('kanso', 'Manual'),
	priority: t('kanso', 'Priority'),
	due: t('kanso', 'Due date'),
	title: t('kanso', 'Title'),
	updated: t('kanso', 'Last updated'),
	estimate: t('kanso', 'Estimate'),
}[sortMode.value] ?? t('kanso', 'Manual')))
// Menu-name suffix: an arrow so the active direction is visible on the toolbar
// without opening the menu. Manual has no direction.
const sortModeMenuName = computed(() => sortMode.value === 'manual'
	? sortModeLabel.value
	: `${sortModeLabel.value} ${sortDir.value === 'asc' ? '↑' : '↓'}`)

// Swimlanes - client-side grouping of the Board view into horizontal lanes by
// assignee / label / priority (#3406). Purely a view over the board summary
// payload (cards already carry labelIds / assigneeIds / priority) - NO extra
// endpoint. Persisted per board per user, mirroring viewMode / sortMode.
const swimlaneMode = ref('none')
try {
	const saved = localStorage.getItem(`kanso.swimlaneMode.${props.id}`)
	if (saved && SWIMLANE_MODES.includes(saved)) swimlaneMode.value = saved
} catch (e) { /* default to none */ }
function setSwimlaneMode(mode) {
	swimlaneMode.value = mode
	try {
		localStorage.setItem(`kanso.swimlaneMode.${props.id}`, mode)
	} catch (e) { /* ignore persistence failure */ }
}

// Compact density (#3415): a per-user, view-only boolean that tightens every
// card tile (smaller padding, single-line title, smaller chips) so more cards
// fit on screen. Purely presentational — no card-data / board-schema change.
// Persisted per board per user, mirroring viewMode / sortMode / swimlaneMode.
// Threaded down to StackColumn (which feeds the virtualizer a smaller estimate
// and re-measures on flip) → CardTile.
const density = ref('comfortable')
try {
	const saved = localStorage.getItem(`kanso.density.${props.id}`)
	if (saved === 'compact' || saved === 'comfortable') density.value = saved
} catch (e) { /* default to comfortable */ }
const isCompact = computed(() => density.value === 'compact')
function setDensity(mode) {
	density.value = mode
	try {
		localStorage.setItem(`kanso.density.${props.id}`, mode)
	} catch (e) { /* ignore persistence failure */ }
}
function toggleDensity() {
	setDensity(isCompact.value ? 'comfortable' : 'compact')
}
// Reload persisted density when the board changes (component is reused).
watch(() => props.id, () => {
	try {
		const saved = localStorage.getItem(`kanso.density.${props.id}`)
		density.value = (saved === 'compact' || saved === 'comfortable') ? saved : 'comfortable'
	} catch (e) { density.value = 'comfortable' }
})

// Per-user collapsed columns (#3677). A collapsed stack renders as a narrow
// rail (title + card count) instead of its full card list. Purely presentational
// and view-only: no card-data / board-schema change. Persisted per board per user
// as a Set<stackId>, mirroring the List/Timeline group-collapse convention
// (kanso.listCollapsed / kanso.timelineCollapsed). Collapse is applied with a CSS
// class + v-show (never v-if) so each StackColumn keeps its virtualizer and drop
// targets mounted — a collapsed rail stays a valid card/stack drop target.
const collapsedStackKey = computed(() => `kanso.stackCollapsed.${props.id}`)
function loadCollapsedStacks() {
	try {
		const saved = localStorage.getItem(collapsedStackKey.value)
		if (saved) return new Set(JSON.parse(saved))
	} catch (e) { /* localStorage unavailable - default to all expanded */ }
	return new Set()
}
const collapsedStacks = ref(loadCollapsedStacks())
// Reload persisted state when the board changes (component is reused across boards).
watch(() => props.id, () => { collapsedStacks.value = loadCollapsedStacks() })

function isStackCollapsed(stackId) {
	return collapsedStacks.value.has(stackId)
}

function toggleStackCollapsed(stackId) {
	const next = new Set(collapsedStacks.value)
	if (next.has(stackId)) next.delete(stackId)
	else next.add(stackId)
	collapsedStacks.value = next
	try {
		localStorage.setItem(collapsedStackKey.value, JSON.stringify([...next]))
	} catch (e) { /* localStorage unavailable - collapse is in-memory only */ }
}

/** Expand a collapsed stack (used when a card is dropped onto its rail). */
function expandStack(stackId) {
	if (!collapsedStacks.value.has(stackId)) return
	const next = new Set(collapsedStacks.value)
	next.delete(stackId)
	collapsedStacks.value = next
	try {
		localStorage.setItem(collapsedStackKey.value, JSON.stringify([...next]))
	} catch (e) { /* localStorage unavailable - collapse is in-memory only */ }
}
/**
 * View-only comparator for the active display sort. Every non-manual mode falls
 * back to the fractional sort key as a stable tiebreaker.
 */
function sortCards(cards) {
	const arr = [...cards]
	if (sortMode.value === 'manual') return arr.sort(bySortKey)

	// Each mode maps a card to a comparable value, or null when the field is
	// "missing" (no due date / no estimate). Missing values ALWAYS sort last,
	// independent of direction; present values flip with sortDir. `compare` is
	// always ascending — sortDir applies the sign. Ties fall back to the
	// fractional sort key.
	let valueOf
	let compare
	if (sortMode.value === 'priority') {
		// 0 ("no priority") is a real low value here, not "missing".
		valueOf = (c) => Number(c.priority ?? 0)
		compare = (a, b) => a - b
	} else if (sortMode.value === 'due') {
		valueOf = (c) => {
			if (!c.duedate) return null
			const t2 = new Date(c.duedate).getTime()
			return Number.isNaN(t2) ? null : t2
		}
		compare = (a, b) => a - b
	} else if (sortMode.value === 'title') {
		valueOf = (c) => String(c.title ?? '')
		compare = (a, b) => a.localeCompare(b)
	} else if (sortMode.value === 'updated') {
		valueOf = (c) => Number(c.lastModified ?? 0)
		compare = (a, b) => a - b
	} else if (sortMode.value === 'estimate') {
		// Rank by the token's value on the board's scale. Unestimated / off-scale
		// tokens are "missing" → sorted last in both directions.
		valueOf = (c) => boardEstimateValue(boardData.value?.board, c.estimate)
		compare = (a, b) => a - b
	} else {
		return arr.sort(bySortKey)
	}

	const mult = sortDir.value === 'asc' ? 1 : -1
	return arr.sort((a, b) => {
		const va = valueOf(a)
		const vb = valueOf(b)
		const ma = va === null
		const mb = vb === null
		if (ma || mb) {
			if (ma && mb) return bySortKey(a, b)
			return ma ? 1 : -1 // missing always last, regardless of direction
		}
		return (compare(va, vb) * mult) || bySortKey(a, b)
	})
}
const { data: boardData, isLoading, isError, error: boardError, refetch: boardRefetch, createStack, createCard, updateStack, deleteStack, restoreStack } = useBoard(boardId)

// Put the board's name in the browser tab (#125), so a bookmarked or pinned
// board reads as "Personal - Kanso - Nextcloud" instead of the bare app name.
// Empty until SOMETHING knows this board's name (and forever if it 403s), which
// the composable treats as "no title of my own" rather than writing `undefined`.
//
// The boards-LIST cache is the second source, and it is what keeps a board→board
// switch from flashing the bare app name (#10445). BoardView is REUSED across
// board switches with a reactive query key (see useBoard.js), so the switch lands
// on a cold `['board', id]` entry and `boardData` is undefined for one round trip
// — long enough for the tab to blink back to `Kanso - Nextcloud`. But `['boards']`
// is already warm on any in-app switch: App.vue mounts it for the whole app to
// render the board nav. So the INCOMING board's own name is there for the asking
// — neither a flash nor the previous board's stale name.
//
// Read out of the cache here rather than giving `useBoard` `placeholderData`: that
// would change what every other consumer of the board query sees mid-switch (they
// would render another board's stacks for a frame) to fix one component's title.
//
// `getQueryData` is not reactive, but it does not need to be — the getter re-runs
// whenever `boardData` or `boardId` changes, which is exactly the switch and the
// resolve. And a deep link / hard reload straight onto a board has no warm
// `['boards']` either, so there the tab keeps Nextcloud's server-rendered title
// until the board query answers: unchanged behaviour, and the honest thing to
// show while nothing client-side knows the board's name yet.
//
// The cache fallback is for a board that is still LOADING. Once the server has
// answered 403/404 the cached row is stale by definition — the board is gone, or
// this user's access to it is — and the tab would go on flying its name over a
// view that says access was lost. Read through apiAnswerStatus for the same
// reason the error copy below does: a 404 Kanso never sent is a server failing to
// answer, and that board is still loading. (Not a disclosure — the name was
// already on this user's screen, and the nav sidebar still lists the same stale
// row; this is the tab agreeing with the view.) Guarded here rather than by
// evicting the board from `['boards']` in useBoard's access latch: that cache is
// shared with the nav, and dropping a row from it to fix one component's title is
// the wider change, with its own product question about the sidebar.
usePageTitle(() => {
	const loaded = boardData.value?.board?.title
	if (loaded) return loaded
	const status = apiAnswerStatus(boardError.value)
	if (status === 403 || status === 404) return ''
	const boards = queryClient.getQueryData(['boards'])
	if (!Array.isArray(boards)) return ''
	const listed = boards.find((b) => Number(b.id) === Number(boardId.value))
	return listed?.title ?? ''
})

// Status-aware board error copy (#3662). A dead deep-link/notification to a
// deleted board 404s; a revoked share 403s. Both should read as an explanatory
// message with a way back to the boards list - not the generic error box. A
// transient network/5xx failure stays retryable.
//
// Read through apiAnswerStatus, not off `error.response.status`, so that a 404
// Kanso never sent - a Nextcloud that briefly stopped routing /apps/kanso/api/*
// answers one for every endpoint at once (#155) - lands on the retryable copy
// instead of telling the user their board was deleted.
const boardErrorStatus = computed(() => apiAnswerStatus(boardError.value))
const boardIsGoneOrForbidden = computed(() =>
	boardErrorStatus.value === 404 || boardErrorStatus.value === 403)
const boardErrorMessage = computed(() => {
	if (boardErrorStatus.value === 403) {
		return t('kanso', 'This board no longer exists or you no longer have access.')
	}
	if (boardErrorStatus.value === 404) {
		return t('kanso', 'This board no longer exists.')
	}
	return t('kanso', 'Couldn\'t load this board. Please try again.')
})
const { enqueueMove, lastError: moveError, dismissError: dismissMoveError } = useCardMove(boardId)
// Drag-to-nest (#5885): a centre-band drop re-parents instead of reordering.
// Reuses the same optimistic setParent mutation the card detail panel's
// "Set parent" / "Add sub-cards" pickers use, so both paths patch (and roll
// back) the board + card caches identically.
const { setParent: setCardParent } = useCardHierarchy(boardId)

// Drag-to-nest is offered only on this board's own surfaces, and only while the
// display sort is manual — other sort modes only accept column moves, so an
// affordance there would promise a nest that never runs.
// CardTile / BoardListView inject this; anything without a provider (a
// cross-board View, which has no card monitor at all) gets `false`.
provide(NEST_ENABLED, computed(() => sortMode.value === 'manual'))
provide(REORDER_ENABLED, computed(() => sortMode.value === 'manual'))

// Built-in card sections this board's manager left switched on (#5894). Tiles
// and list rows inject it rather than take a prop, so it reaches CardTile
// through StackColumn / SwimlaneRow untouched. Rides the board payload, so a
// manager's change propagates through the normal delta/realtime path - no
// reload. A cross-board View has no provider and gets all-enabled, since its
// rows mix boards with different settings.
const boardCardFeatures = computed(() => normalizeCardFeatures(boardData.value?.board?.cardFeatures))
provide(CARD_FEATURES, boardCardFeatures)
const visibleEstimateScale = computed(() => (boardCardFeatures.value.estimate ? boardData.value?.board?.estimateScale ?? 'none' : 'none'))

// Screen-reader announcer (aria-live="polite"). Provided here so descendants
// (CardModal via router-view) can announce their own actions through one region.
const { message: announceMessage, announce } = provideAnnouncer()

/** Human title of a stack by id, for announcements. */
function stackTitleById(stackId) {
	return sortedStacks.value.find((s) => s.id === stackId)?.title ?? ''
}

/** Human title of a card by id, for announcements. */
function cardTitleById(id) {
	return allVisibleCards.value.find((c) => c.id === Number(id))?.title || t('kanso', 'Card')
}

/**
 * Drag-to-nest (#5885): make `cardId` a sub-card of the card described by
 * `targetData`. Called from the card monitor when the drop landed in a target
 * card's centre band.
 *
 * Every rule the server enforces has already been applied client-side (the
 * centre band is simply not offered otherwise), so this is the happy path; a
 * rejection can still arrive from a concurrent edit and surfaces as a warning
 * with the optimistic patch rolled back by the mutation.
 *
 * The re-parent is AWAITED before any column move is queued, for two reasons:
 * setParent's own onSettled invalidates the board, which would refetch pre-move
 * state over an in-flight move's optimistic patch (the "no invalidate while a
 * move is pending" invariant in useCardMove), and a rejected nest must not
 * leave the card sitting in a column the user never asked for.
 *
 * @param {number} cardId the dragged card
 * @param {object} targetData the hovered card's drop-target data
 * @param {number} sourceStackId the column the dragged card came from
 * @param {?number} sourceParentId the dragged card's current parent, if any
 */
async function nestCard(cardId, targetData, sourceStackId, sourceParentId) {
	const parentCardId = Number(targetData.cardId)
	// Dropped onto the parent it already has - nothing to write.
	if (sourceParentId != null && Number(sourceParentId) === parentCardId) return

	const movedTitle = cardTitleById(cardId)
	const parentTitle = cardTitleById(parentCardId)
	try {
		await setCardParent(
			Number(cardId),
			parentCardId,
			sourceParentId != null ? Number(sourceParentId) : null,
		)
	} catch (err) {
		showWarning(err?.response?.data?.error || t('kanso', 'Couldn\'t make this card a sub-card.'))
		return
	}
	announce(t('kanso', '{card} is now a sub-card of {parent}', { card: movedTitle, parent: parentTitle }, { escape: false, sanitize: false }))

	// setParent does not touch the column, and the list view only indents a child
	// under a parent in the SAME group - so a cross-column nest also moves the
	// card in, landing it directly beneath its new parent.
	if (targetData.stackId === sourceStackId) return
	const stackCards = (cardsByStack.value.get(targetData.stackId) ?? [])
		.filter((c) => c.id !== cardId)
	const parentIdx = stackCards.findIndex((c) => c.id === parentCardId)
	const parentCard = stackCards[parentIdx]
	if (!parentCard) return // parent moved away under us; the relation still stands
	const nextCard = parentIdx < stackCards.length - 1 ? stackCards[parentIdx + 1] : null
	let optimisticKey
	try {
		optimisticKey = nextCard
			? between(parentCard.sortKey, nextCard.sortKey)
			: after(parentCard.sortKey)
	} catch {
		optimisticKey = parentCard.sortKey // fixed on reconcile
	}
	expandStack(targetData.stackId)
	enqueueMove({ cardId, targetStackId: targetData.stackId, afterCardId: parentCard.id, optimisticKey })
}

/**
 * Apply a plain (edge / column) card drop: the optional parent change the drop
 * position implies, then the move itself.
 *
 * `parentChange` is non-null only in list view, which renders children indented
 * under their parent — so "drag the row out of the indent" is a gesture the user
 * can see themselves perform. Dropping a sub-card at a top-level position clears
 * its parent; reordering it among its own siblings does not (the row stays at
 * the same level, so no change is produced at all).
 *
 * The re-parent is AWAITED before the move is queued, for the same two reasons
 * nestCard does it: setParent's onSettled invalidates the board, which must not
 * land on top of an in-flight optimistic move, and a rejected re-parent must not
 * leave the card in a column the user never asked for.
 *
 * @param {object} args arguments
 * @param {number} args.cardId the dragged card
 * @param {?number} args.sourceParentId the dragged card's parent before the drop
 * @param {?{parentCardId: ?number, intent: string}} args.parentChange the level change, if any
 * @param {?object} args.move the enqueueMove payload, or null when the position is unchanged
 */
async function applyCardDrop({ cardId, sourceParentId, parentChange, move }) {
	// The drop data was built when the row registered its drop target, which a
	// realtime delta can outdate mid-drag (row registrations are deliberately
	// held back for the duration of a drag). Re-read the card's parent from the
	// cache so a change someone else already made is not written a second time.
	const storedParentId = allVisibleCards.value.find((c) => c.id === Number(cardId))?.parentCardId ?? null
	if (parentChange !== null && Number(storedParentId ?? 0) === Number(parentChange.parentCardId ?? 0)) {
		parentChange = null
	}

	if (parentChange !== null) {
		const movedTitle = cardTitleById(cardId)
		try {
			await setCardParent(
				Number(cardId),
				parentChange.parentCardId,
				storedParentId != null ? Number(storedParentId) : (sourceParentId != null ? Number(sourceParentId) : null),
			)
		} catch (err) {
			showWarning(err?.response?.data?.error
				|| (parentChange.parentCardId === null
					? t('kanso', 'Couldn\'t remove this card from its parent.')
					: t('kanso', 'Couldn\'t make this card a sub-card.')))
			return
		}
		announce(parentChange.parentCardId === null
			? t('kanso', '{card} is no longer a sub-card', { card: movedTitle }, { escape: false, sanitize: false })
			: t('kanso', '{card} is now a sub-card of {parent}', {
				card: movedTitle,
				parent: cardTitleById(parentChange.parentCardId),
			}, { escape: false, sanitize: false }))
	}

	if (!move) return

	// A card dropped onto a collapsed column's rail lands at the end of that
	// stack; expand it so the moved card is visible rather than silently
	// disappearing into a collapsed rail.
	expandStack(move.targetStackId)
	enqueueMove(move)

	// Announce the user's own move to assistive tech.
	announce(t('kanso', '{card} moved to {stack}', {
		card: (cardsByStack.value.get(move.targetStackId) ?? []).find((c) => c.id === cardId)?.title
			|| cardTitleById(cardId),
		stack: stackTitleById(move.targetStackId),
	}, { escape: false, sanitize: false }))
}
const { toggle: boardWatchToggle } = useBoardSubscription(boardId)
// The chosen background preset resolved to its CSS gradient (null = none). The
// key → CSS mapping lives client-side; an unknown key resolves to null.
const boardBackground = computed(() => backgroundCss(boardData.value?.board?.background))
// Project chat link (#3748): server-validated to http/https; empty/unset = no
// button. Shown to every member (setting it is MANAGE-gated in board settings).
const boardChatUrl = computed(() => boardData.value?.board?.chatUrl || null)
const isBoardSubscribed = computed(() => boardData.value?.subscription?.subscribed ?? false)
function toggleBoardWatch() {
	boardWatchToggle.mutate({ subscribed: !isBoardSubscribed.value })
}
const { participantList } = useAssignees(boardId)

// Resolve current Nextcloud user id - OC.getCurrentUser() is always available in NC apps
const currentUserId = (() => {
	try {
		return window.OC?.getCurrentUser?.()?.uid ?? ''
	} catch {
		return ''
	}
})()

const newStackTitle = ref('')
const stackError = ref('')
const stacksWrapRef = ref(null)
let boardCleanup = () => {}

// Label settings panel visibility
const showSettings = ref(false)

// The consolidated ⋯ "More" overflow menu open state. Controlled so in-place
// actions (settings panel, multi-select, watch) can dismiss the menu explicitly
// — otherwise its popover lingers over the docked settings panel and eats clicks.
const moreMenuOpen = ref(false)

// ── Card-template manager (#3634) ─────────────────────────────────────────────
// Board-scoped modal to view / edit / delete / unmark / create templates (which
// are hidden from the live board). Opened from a column's "＋ From template" menu.
const showManageTemplates = ref(false)

/** Whether the current user may EDIT this board (bit 2). Gates template mutations. */
const canEditBoard = computed(() => ((boardData.value?.permissions ?? 0) & 2) !== 0)
// MANAGE (bit 8 of the board payload's `permissions`, see PermissionService).
// Only gates the "Edit description" shortcut in the description modal — the
// server refuses the write regardless.
const canManageBoard = computed(() => ((boardData.value?.permissions ?? 0) & 8) !== 0)

// Published to every descendant so the write affordances that are too deep to
// take a prop — a card tile's drag handle, a list row's, a column's reorder
// handle — disappear for a read-only member instead of offering a gesture the
// server can only answer with a 403. Provided here rather than beside the other
// `provide()` calls above because `canEditBoard` is declared at this point.
// Surfaces with no provider (a cross-board View) default to true; see
// ../services/boardPermissions.js.
provide(BOARD_CAN_EDIT, canEditBoard)

/** First (sorted, non-archived) stack id — hosts a freshly created blank template. */
const firstStackId = computed(() => sortedStacks.value[0]?.id ?? null)

/**
 * Open a template card in the existing CardModal for editing. Reuses the board's
 * card-open route path; the manager modal stays closed behind it so returning
 * from the card lands back on the board.
 */
function openTemplateForEdit(cardId) {
	showManageTemplates.value = false
	router.push({ name: 'card-modal', params: { id: props.id, cardId } })
}

// ── Board attachments (#10670) ────────────────────────────────────────────────
// Board-scoped modal listing every file attached to any card the viewer may
// see, so an attachment is findable without opening each card in turn.
const showBoardAttachments = ref(false)

/**
 * Open the card a listed attachment belongs to. Same route the template manager
 * uses; the listing closes behind it so returning from the card lands on the
 * board rather than back in the list.
 */
function openCardFromAttachments(cardId) {
	showBoardAttachments.value = false
	router.push({ name: 'card-modal', params: { id: props.id, cardId: String(cardId) } })
}

// ── Command palette visibility ────────────────────────────────────────────────
const showCommandPalette = inject(COMMAND_PALETTE_OPEN)

// ── Keyboard shortcuts overlay ────────────────────────────────────────────────
const showShortcuts = ref(false)
const shortcutError = ref('')

// ── One-time "press ? for shortcuts" discoverability hint (#3413) ─────────────
// A subtle, dismissible nudge shown once after the user first opens a board.
// Whether it has been dismissed is persisted PER USER via NC config (the shared
// `dismissed_hints` settings key), so it never re-appears on any device.
const SHORTCUTS_HINT_ID = 'shortcuts-discoverability'
const showShortcutsHint = ref(false)

async function loadShortcutsHint() {
	try {
		const s = await getSettings()
		const dismissed = Array.isArray(s?.dismissedHints) ? s.dismissedHints : []
		if (!dismissed.includes(SHORTCUTS_HINT_ID)) {
			showShortcutsHint.value = true
		}
	} catch {
		// Non-fatal: just don't show the hint if settings can't be read.
	}
}

async function dismissShortcutsHint() {
	showShortcutsHint.value = false
	try {
		const s = await getSettings()
		const dismissed = Array.isArray(s?.dismissedHints) ? s.dismissedHints : []
		if (!dismissed.includes(SHORTCUTS_HINT_ID)) {
			await updateSettings({ dismissedHints: [...dismissed, SHORTCUTS_HINT_ID] })
		}
	} catch {
		// Non-fatal: it will re-appear next load, which is acceptable.
	}
}

// Opening the overlay from the hint both shows it and permanently dismisses the hint.
function openShortcutsFromHint() {
	showShortcuts.value = true
	dismissShortcutsHint()
}

// ── Search box ref (for programmatic focus via '/' shortcut) ─────────────────
const searchBoxRef = ref(null)
const headerRef = ref(null)

// ── Board description (#173) ─────────────────────────────────────────────────
// Read-only here; it is set in board settings (MANAGE-only). The raw markdown is
// handed to the modal, which is the only thing that renders it — through the
// shared sanitising renderer, so the stored value stays raw markdown and the page
// never receives user-supplied markup.
const boardDescription = computed(() => boardData.value?.board?.description || '')
const showDescription = ref(false)
// Which board-settings section to open on. The gear opens Labels, as it always
// has; the note's Edit shortcut hands a manager straight to the field that sets
// the description, which lives in General.
const settingsInitialTab = ref('labels')
const settingsPanelRef = ref(null)
let settingsFocusTarget = null

function closeSettings(returnFocus = false) {
	const focusInside = returnFocus === true || settingsPanelRef.value?.containsFocus()
	showSettings.value = false
	if (focusInside) {
		const target = settingsFocusTarget?.isConnected && settingsFocusTarget.getClientRects().length
			? settingsFocusTarget
			: headerRef.value?.querySelector('.board-view__more-menu button')
		if (target?.isConnected && target.getClientRects().length) target.focus({ preventScroll: true })
	}
}

function toggleSettings() {
	moreMenuOpen.value = false
	if (showSettings.value) {
		settingsFocusTarget = headerRef.value?.querySelector('.board-view__more-menu button')
		closeSettings(true)
		return
	}
	settingsFocusTarget = headerRef.value?.querySelector('.board-view__more-menu button')
	settingsInitialTab.value = 'labels'
	showSettings.value = true
}

function openSettingsOnDescription() {
	showDescription.value = false
	settingsFocusTarget = headerRef.value?.querySelector('[data-test="board-description-btn"]')
	// Seeds a COLD open: the panel then mounts on General directly, with no
	// visible hop through Labels.
	settingsInitialTab.value = 'general'
	if (showSettings.value) {
		// Already open, so there is no mount to seed — and the prop may already
		// hold 'general' from a previous trip through here, with the user having
		// clicked another section since. Ask the live panel instead of hoping a
		// prop change fires.
		settingsPanelRef.value?.openTab('general')
		return
	}
	showSettings.value = true
}
// Hover text for the ⓘ button: the first line or so of the description as PLAIN
// text (a title attribute cannot render markdown), so the button says what it
// opens. Flattened by the shared helper rather than a regex strip, so the hint
// agrees with what the renderer understands.
const DESCRIPTION_HINT_CHARS = 140
const descriptionTooltip = computed(() => {
	const text = flattenMarkdown(boardDescription.value).text
	if (!text) return t('kanso', 'What this board is for')
	return text.length > DESCRIPTION_HINT_CHARS
		? text.slice(0, DESCRIPTION_HINT_CHARS).trimEnd() + '…'
		: text
})

// Responsive header (#mobile). When the header is too narrow to hold the full
// toolbar with labels, the secondary controls (view mode, sort, density) collapse
// into the ⋯ More menu and the back button + filter go icon-only, so nothing is
// ever pushed off-screen. Driven by the header's OWN width (a ResizeObserver, see
// onHeaderResize) — not a viewport media query — because the available width also
// changes when the app-navigation sidebar opens/closes, not just on real mobile.
const NARROW_HEADER_PX = 860
const isNarrow = ref(false)

function dismissActionError() {
	dismissMoveError()
	shortcutError.value = ''
}

// ── Keyboard navigation state ─────────────────────────────────────────────────
/** Currently keyboard-focused card id (number | null). */
const focusedCardId = ref(null)

/** Currently mouse-hovered card id (number | null). Feeds the Space quick-preview. */
const hoveredCardId = ref(null)

// ── Quick-look preview state ──────────────────────────────────────────────────
/** Card id the floating preview is open for (number | null). */
const previewCardId = ref(null)
/** Anchor rect (the originating tile's bounding box) for positioning the panel. */
const previewAnchorRect = ref(null)

/** Map<stackId, StackColumn component instance> - populated by function refs. */
const columnRefs = new Map()

function registerColumnRef(stackId, el) {
	if (el) {
		columnRefs.set(stackId, el)
	} else {
		columnRefs.delete(stackId)
	}
}

/**
 * Lane-scoped column-ref registrar (swimlane mode). Keyboard card-navigation is
 * flat-board only, so lane columns are stored under a composite key that never
 * collides with the flat stackId keys - keeping the flat map clean while still
 * letting the components mount/unmount their refs cleanly.
 */
function registerLaneColumnRef(laneKey, stackId, el) {
	const key = `${laneKey}::${stackId}`
	if (el) {
		columnRefs.set(key, el)
	} else {
		columnRefs.delete(key)
	}
}

// ── Label computed helpers ────────────────────────────────────────────────────

/** All board-level labels from the board payload. */
const boardLabels = computed(() => boardData.value?.labels ?? [])

/** Map<id, label> for O(1) lookup by id - passed to StackColumn → CardTile. */
const labelsById = computed(() => {
	const map = new Map()
	for (const label of boardLabels.value) {
		map.set(label.id, label)
	}
	return map
})

/** All board-level projects from the board payload (the viewer's own, referenced by visible cards). */
const boardProjects = computed(() => boardData.value?.projects ?? [])

/** Map<id, project> for O(1) lookup by id - passed to StackColumn → CardTile. */
const projectsById = computed(() => {
	const map = new Map()
	for (const project of boardProjects.value) {
		map.set(project.id, project)
	}
	return map
})

// ── Composable filter state (#3407) ───────────────────────────────────────────
// A generalization of the old label/priority dropdown into a multi-dimension
// filter bar: labels / assignees / due / done / priority. AND across dimensions,
// OR within each (see useBoardFilters). Purely client-side over the summary
// payload. The active filter is mirrored to the URL query (shareable links) and
// can be saved as a named per-user view.
const filterState = createFilterState()
// A live predicate rebuilt whenever the filter changes. `now` is captured once
// per rebuild so the "this week" / "overdue" windows stay stable across a pass.
const filterPredicate = computed(() => makePredicate(filterState, Date.now()))
// Whether the filter bar is currently narrowing what the columns show. Only used
// for wording (#10430): a column action that says "all cards" must instead name
// the visible count when a filter is hiding some of them.
const filterActive = computed(() => !filterIsEmpty(serializeFilter(filterState)))

// ── Saved views (#3407) ───────────────────────────────────────────────────────
// Per-user, per-board named filter snapshots; the sidebar lists them from the same cache.
const savedFiltersQuery = useSavedFilters()
const savedFilters = computed(() => savedFiltersQuery.forBoard(boardId.value))
const filterError = ref('')

const activeSavedName = computed(() => {
	const current = JSON.stringify(serializeFilter(filterState))
	const match = savedFilters.value.find((v) => canonicalFilter(v.filter) === current)
	return match?.name ?? ''
})

async function handleSaveFilter(name) {
	filterError.value = ''
	try {
		await savedFiltersQuery.save.mutateAsync({ boardId: props.id, name, filter: serializeFilter(filterState) })
	} catch (err) {
		filterError.value = err?.response?.data?.error || t('kanso', 'Failed to save the filter.')
	}
}

function handleApplySavedFilter(view) {
	applyFilter(filterState, view?.filter ?? {})
}

async function handleDeleteSavedFilter(name) {
	filterError.value = ''
	try {
		await savedFiltersQuery.remove.mutateAsync({ boardId: props.id, name })
	} catch (err) {
		filterError.value = err?.response?.data?.error || t('kanso', 'Failed to delete the filter.')
	}
}

// ── URL ↔ filter sync (shareable links) ───────────────────────────────────────
// Two watchers keep the live filter and the URL query in lock-step. There is NO
// mutation guard flag: the feedback loop is broken purely by value-equality —
// each watcher no-ops when the two sides already encode the same filter, so an
// edit propagates exactly one hop and then settles. Only the filter keys (one
// per filter dimension, matching filterToQuery / FILTER_QUERY_KEYS) are owned
// here; other query params are preserved untouched.

// Apply the URL's filter params onto the state (shared link / back-forward).
function applyUrlToFilter() {
	applyFilter(filterState, queryToFilter(route.query))
}

// Push the live filter into the URL query (replace, so filtering doesn't spam
// browser history). No-ops when the URL already reflects the filter.
watch(filterState, () => {
	const q = filterToQuery(serializeFilter(filterState))
	// Preserve any non-filter query params already on the route.
	const preserved = {}
	for (const [k, v] of Object.entries(route.query)) {
		if (!FILTER_QUERY_KEYS.includes(k)) preserved[k] = v
	}
	const next = { ...preserved, ...q }
	if (JSON.stringify(next) !== JSON.stringify(route.query)) {
		router.replace({ query: next }).catch(() => {})
	}
}, { deep: true })

// External URL changes (shared link load, back/forward): re-apply onto state,
// but only when the URL encodes a different filter than the live state — else
// this would fight the watcher above. Compare on the canonical query form so a
// hand-typed order or string/number difference doesn't count as a change.
watch(() => route.query, () => {
	const desired = JSON.stringify(queryToFilter(route.query))
	const currentAsQuery = JSON.stringify(queryToFilter(filterToQuery(serializeFilter(filterState))))
	if (desired !== currentAsQuery) {
		applyUrlToFilter()
	}
}, { deep: true })

const bySortKey = (a, b) => (a.sortKey < b.sortKey ? -1 : a.sortKey > b.sortKey ? 1 : 0)

// Where a card moved under a non-manual sort lands in the target stack's manual
// order: wherever a new card would. Hidden (filtered-out) cards count, so the
// anchor is the stack's true end.
function manualOrderPlacement(cardId, stackId) {
	const stackCards = (boardData.value?.cards ?? [])
		.filter((c) => c.stackId === stackId && !c.archived && c.id !== cardId)
		.sort(bySortKey)
	if (stackCards.length === 0) return { afterCardId: null, optimisticKey: initial() }
	const onTop = boardData.value?.board?.newCardsOnTop === true
	const anchor = onTop ? stackCards[0] : stackCards[stackCards.length - 1]
	let optimisticKey
	try {
		optimisticKey = onTop ? before(anchor.sortKey) : after(anchor.sortKey)
	} catch {
		optimisticKey = anchor.sortKey
	}
	return { afterCardId: onTop ? null : anchor.id, optimisticKey }
}

const sortedStacks = computed(() => {
	if (!boardData.value?.stacks) return []
	return [...boardData.value.stacks]
		.filter((s) => !s.archived)
		.sort(bySortKey)
})

/**
 * Archived (but not deleted) cards sourced from the board payload.
 * The board GET already returns archived cards in the cards array - we just
 * need to surface them here. No additional API call is required.
 */
const archivedCards = computed(() =>
	(boardData.value?.cards ?? []).filter((c) => c.archived),
)

const cardsByStack = computed(() => {
	const map = new Map()
	const passes = filterPredicate.value
	for (const card of boardData.value?.cards ?? []) {
		if (card.archived) continue
		// Composable filter (#3407): AND across dimensions, OR within each.
		// filter-first, then group (swimlanes read this already-filtered map).
		if (!relationPicking.value && !passes(card)) continue
		if (!map.has(card.stackId)) map.set(card.stackId, [])
		map.get(card.stackId).push(card)
	}
	for (const [stackId, cards] of map) map.set(stackId, sortCards(cards))
	return map
})

// All filtered, non-archived cards flattened - the Timeline view's input.
const allVisibleCards = computed(() => {
	const out = []
	for (const cards of cardsByStack.value.values()) out.push(...cards)
	return out
})

function cardsForStack(stackId) {
	return cardsByStack.value.get(stackId) ?? []
}

// Swimlane partition of the (already filtered + display-sorted) cardsByStack.
// Empty array when swimlanes are off, so the flat board path is untouched.
const lanes = computed(() => {
	if (swimlaneMode.value === 'none') return []
	return buildLanes(
		swimlaneMode.value,
		cardsByStack.value,
		boardLabels.value,
		participantList.value,
	)
})

// ── Quick-look preview helpers ────────────────────────────────────────────────
// The preview reads its meta straight from the board summary card already in the
// cache; only the description is lazily fetched inside CardPreview via useCard.
const boardCardsById = computed(() => {
	const map = new Map()
	for (const c of boardData.value?.cards ?? []) map.set(c.id, c)
	return map
})

/** The board summary card the preview is open for, or null. */
const previewCard = computed(() =>
	previewCardId.value == null ? null : (boardCardsById.value.get(previewCardId.value) ?? null),
)

/**
 * Toggle the quick-look preview for a given card id. Called from the Space
 * branch in handleKeydown. Capturing the tile's rect anchors the panel; if the
 * tile isn't in the DOM (edge case) the preview still opens, centered.
 */
function togglePreview(cardId) {
	if (cardId == null) return
	if (previewCardId.value === cardId) {
		closePreview()
		return
	}
	const el = document.querySelector(`[data-card-id="${cardId}"]`)
	previewAnchorRect.value = el ? el.getBoundingClientRect() : null
	previewCardId.value = cardId
}

function closePreview() {
	previewCardId.value = null
	previewAnchorRect.value = null
}

/** Open the full card modal for the previewed card, dismissing the preview. */
function openPreviewCard() {
	const id = previewCardId.value
	closePreview()
	if (id == null) return
	router.push({ name: 'card-modal', params: { id: props.id, cardId: id } })
}

// If the previewed card disappears from the board (archived/deleted/filtered),
// close the preview so it can't dangle over a stale rect.
watch(previewCard, (card) => {
	if (previewCardId.value != null && !card) closePreview()
})

// Live preview that follows keyboard selection (#3908). While the quick-look
// panel is open, moving the keyboard focus (arrow / hjkl) switches the preview
// to the newly selected card and re-anchors the popover next to its tile. Only
// keyboard focus is followed, not mouse hover, so the panel never chases the
// cursor. navigateTo scrolls the virtualizer + focuses on the next
// nextTick+rAF, so we read the tile rect on the same timing (a seq guard drops
// a stale re-anchor if focus moves again before this one resolves). If the tile
// isn't in the DOM the rect is null and the panel falls back to centered.
let previewFollowSeq = 0
watch(focusedCardId, async (id) => {
	if (previewCardId.value == null || id == null) return
	const seq = ++previewFollowSeq
	previewCardId.value = id
	await nextTick()
	await new Promise((resolve) => requestAnimationFrame(resolve))
	// A newer focus change (or a close) superseded this one - drop the re-anchor.
	if (seq !== previewFollowSeq || previewCardId.value !== id) return
	const el = document.querySelector(`[data-card-id="${id}"]`)
	previewAnchorRect.value = el ? el.getBoundingClientRect() : null
})

// ── Keyboard navigation helpers (declared after cardsByStack + sortedStacks) ──
// NOTE: function declarations are hoisted and can reference these computeds
// safely. Only computed() and watch() calls must follow their dependencies.

/**
 * Derive (stackIdx, cardIdx) for a given cardId from the current sortedStacks
 * + cardsByStack. Returns null when the card is not found (e.g. after archive).
 */
function findCardPosition(cardId) {
	if (cardId == null) return null
	for (let si = 0; si < sortedStacks.value.length; si++) {
		const stack = sortedStacks.value[si]
		const cards = cardsByStack.value.get(stack.id) ?? []
		const ci = cards.findIndex((c) => c.id === cardId)
		if (ci !== -1) return { stackIdx: si, cardIdx: ci }
	}
	return null
}

/** Non-empty stacks in sorted order (for left/right navigation). */
const nonEmptyStacks = computed(() =>
	sortedStacks.value.filter((s) => (cardsByStack.value.get(s.id) ?? []).length > 0),
)

/**
 * After computing target stackId + cardIdx, focus the card:
 * 1. scroll virtualizer to the index
 * 2. wait for nextTick + rAF
 * 3. querySelector and .focus()
 */
let navSeq = 0
let navPending = false

function handleBoardFocus(event) {
	const tile = event.target.closest('.card-tile')
	if (!tile) return
	const id = Number(tile.dataset.cardId)
	if (!findCardPosition(id)) return
	if (navPending && id !== focusedCardId.value) {
		navSeq++
		navPending = false
	}
	focusedCardId.value = id
}

async function navigateTo(stackId, cardIdx) {
	const cards = cardsByStack.value.get(stackId) ?? []
	if (!cards.length) return
	const clamped = Math.max(0, Math.min(cardIdx, cards.length - 1))
	const card = cards[clamped]
	focusedCardId.value = card.id
	const col = columnRefs.get(stackId)
	if (col) col.scrollToIndex(clamped)
	// Rapid keypresses race here: only the newest navigation may focus,
	// or an older one resolving late would drag DOM focus backwards.
	const seq = ++navSeq
	navPending = true
	await nextTick()
	await new Promise((resolve) => requestAnimationFrame(resolve))
	if (seq !== navSeq) return
	document.querySelector(`[data-card-id="${card.id}"]`)?.focus()
	navPending = false
}

// Clear focusedCardId / hoveredCardId when the card disappears from cardsByStack
// (archived, deleted, filtered out). Without this the hovered id could dangle
// after the tile unmounts (no mouseleave fires) and a later Space would target a
// stale id. The previewCard computed also guards, but clearing here keeps the
// hover anchor honest.
watch(cardsByStack, () => {
	if (focusedCardId.value != null && !findCardPosition(focusedCardId.value)) {
		focusedCardId.value = null
	}
	if (hoveredCardId.value != null && !findCardPosition(hoveredCardId.value)) {
		hoveredCardId.value = null
	}
})

// ── "Find the card on board" (#10062) ─────────────────────────────────────────
// The reverse of search: you arrive at a card with no spatial context (a search
// hit, My Tasks, the Inbox, a KAN-123 deep link) and want to know WHERE it sits.
// The card's ⋯ menu routes here with `?reveal=<cardId>`; this side scrolls the
// board to that card and rings it. A query param (not an event bus) because the
// entry point may be a different route entirely — the full-page card view, or a
// card on another board — and the board has to mount before it can scroll.

/** Card id currently ringed as "here it is", or null. Threaded to every tile. */
const revealedCardId = ref(null)
let revealTimer = null

/** The reveal asked for by the URL, held until the board payload has arrived. */
const pendingRevealId = ref(null)

watch(() => route.query.reveal, (raw) => {
	const id = Number(raw)
	if (Number.isInteger(id) && id > 0) pendingRevealId.value = id
}, { immediate: true })

// Runs once both the request and the board data exist. `reveal` is consumed
// (dropped from the URL) before scrolling so a later reload — or the filter
// watcher rewriting the query — can't fire the jump a second time.
watch([pendingRevealId, boardData], () => {
	const id = pendingRevealId.value
	if (id == null || !boardData.value) return
	pendingRevealId.value = null
	if (route.query.reveal !== undefined) {
		const query = { ...route.query }
		delete query.reveal
		router.replace({ query }).catch(() => {})
	}
	revealCard(id)
}, { immediate: true })

/**
 * Scroll the board to a card and ring it for a couple of seconds.
 *
 * Every way this can silently do nothing is an explicit branch: an archived card
 * is not on the board at all, a filtered-out card is not rendered, and a
 * collapsed column has no visible list. Each of those TELLS the user rather than
 * scrolling nowhere. The scroll itself must drive the virtualizer (the row is
 * very likely not mounted) before any DOM element exists to scroll to.
 * @param {number} cardId the card to locate
 */
async function revealCard(cardId) {
	const card = (boardData.value?.cards ?? []).find((c) => Number(c.id) === Number(cardId))
	if (!card) {
		showWarning(t('kanso', 'That card is not on this board any more.'))
		return
	}
	// Archived cards are dropped from cardsByStack, so there is no tile to find.
	if (card.archived) {
		showWarning(t('kanso', 'This card is archived, so it is not on the board. Un-archive it to put it back.'))
		return
	}
	// The board is only scrollable in Board view; List and Timeline have no
	// columns to point at. "Find on board" means the board, so switch to it.
	if (viewMode.value !== 'board') setViewMode('board')
	// A collapsed column renders a 48px rail with its list hidden.
	expandStack(card.stackId)
	await nextTick()

	// With swimlanes on, the card lives in a lane (and a card with several
	// assignees/labels is rendered in each matching lane — take the first).
	// Column refs are registered under a composite key in that mode.
	const lane = swimlaneMode.value === 'none'
		? null
		: lanes.value.find((l) => (l.cardsByStack.get(card.stackId) ?? []).some((c) => c.id === card.id))
	const cards = lane
		? (lane.cardsByStack.get(card.stackId) ?? [])
		: (cardsByStack.value.get(card.stackId) ?? [])
	const index = cards.findIndex((c) => c.id === card.id)
	if (index === -1) {
		// It IS on the board, just not rendered: the active filter excludes it.
		// Saying so is the whole point — a silent no-op reads as a broken button.
		showWarning(t('kanso', 'This card is hidden by the current filter. Clear the filter to see it.'))
		return
	}

	const col = columnRefs.get(lane ? `${lane.key}::${card.stackId}` : card.stackId)
	// Mount the row: at index 400 of a long column there is no DOM node yet.
	col?.scrollToIndex(index)
	await nextTick()
	await new Promise((resolve) => requestAnimationFrame(resolve))

	// Scoped to the column so the right lane's copy wins; scrollIntoView then
	// handles the axes the virtualizer doesn't — the columns' horizontal scroll
	// and, with swimlanes, the lane strip's vertical one.
	const el = (col?.$el ?? document).querySelector(`[data-card-id="${card.id}"]`)
		?? document.querySelector(`[data-card-id="${card.id}"]`)
	el?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
	el?.focus()
	focusedCardId.value = card.id

	revealedCardId.value = card.id
	if (revealTimer) clearTimeout(revealTimer)
	revealTimer = setTimeout(() => {
		revealedCardId.value = null
		revealTimer = null
	}, 2400)
	announce(t('kanso', '{card} is in {stack}', {
		card: card.title,
		stack: stackTitleById(card.stackId),
	}, { escape: false, sanitize: false }))
}

onUnmounted(() => {
	if (revealTimer) clearTimeout(revealTimer)
	if (relationPicker.value?.phase === 'selecting' && relationPicker.value.boardId === String(props.id)) clearRelationPick()
})

watch(relationPicking, (active) => {
	if (!active) return
	showDescription.value = false
	showManageTemplates.value = false
	showBoardAttachments.value = false
	showShortcuts.value = false
	moreMenuOpen.value = false
	closePreview()
})

function handleKeydown(e) {
	// Guard: composing (IME)
	if (e.isComposing) return
	if (showCommandPalette.value) return
	if (relationPicking.value && (showDescription.value || showManageTemplates.value
		|| showBoardAttachments.value || showShortcuts.value || previewCardId.value != null)) return
	if (relationPicking.value && e.target instanceof Element
		&& e.target.closest('input, textarea, [contenteditable], [role="dialog"], [role="menu"]')) return
	if (relationPicking.value && e.key === 'Escape' && !e.defaultPrevented) {
		e.preventDefault()
		returnFromRelationPicker(null)
		return
	}
	if (relationPicking.value && !['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'h', 'j', 'k', 'l', 'e'].includes(e.key)) return
	// Guard: modifier keys held (but allow Shift for '?')
	if (e.ctrlKey || e.metaKey || e.altKey) return
	// Guard: typing context
	const target = e.target
	if (target.closest('input, textarea, [contenteditable]')) return
	// Guard: card modal child route active
	if (route.name === 'card-modal') return
	// Guard: the board-description note is open (#173). It is a REAL modal
	// (focus-trapped, aria-modal), so no board shortcut may reach through it —
	// and that has to be decided HERE, above the preview branches below, not at
	// the overlay-open guard further down: with focus on the note's Edit button
	// Space would otherwise be swallowed by togglePreview() instead of pressing
	// the button, and Escape would close a card preview behind the note instead
	// of the note itself. The settings DRAWER is guarded lower down on purpose —
	// it is non-blocking, and the board stays usable beside it.
	if (showDescription.value) return
	// '?' toggles the shortcuts overlay in BOTH directions, so it must be
	// handled before the overlay-open guard below.
	if (e.key === '?') {
		e.preventDefault()
		showShortcuts.value = !showShortcuts.value
		return
	}
	// '/' focuses the search box - handled before the overlay-open guard so it
	// always works as long as no input-like element is already focused.
	if (e.key === '/') {
		e.preventDefault()
		searchBoxRef.value?.focus()
		return
	}

	// ── Quick-look preview (Space) ────────────────────────────────────────────
	// Space peeks the hovered (mouse) or keyboard-focused card in a floating
	// read-only panel. preventDefault stops the board scrolling. The typing guard
	// above has already bailed, so a space typed in the composer still inserts a
	// space. When a preview is already open, Space / Escape close it and Enter
	// opens the full card - handled here, before the overlay-open guard below.
	if (previewCardId.value != null) {
		if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Escape') {
			e.preventDefault()
			closePreview()
			return
		}
		if (e.key === 'Enter') {
			e.preventDefault()
			openPreviewCard()
			return
		}
	}
	if (e.key === ' ' || e.key === 'Spacebar') {
		e.preventDefault()
		togglePreview(hoveredCardId.value ?? focusedCardId.value)
		return
	}

	// Guard: settings modal or shortcuts overlay open
	if ((showSettings.value && !relationPicking.value) || showShortcuts.value) return

	if ((e.key === 'x' || e.key === 'Escape') && !e.repeat && !e.defaultPrevented
		&& !showCommandPalette.value && previewCardId.value == null
		&& viewMode.value === 'board' && swimlaneMode.value === 'none') {
		const boardTile = target.matches('.card-tile') && stacksWrapRef.value?.contains(target)
		const bar = target.closest('.bulk-action-bar')
		if (e.key === 'Escape' && bulk.selectionMode.value
			&& (boardTile || (bar && !bar.querySelector('[aria-expanded="true"]')))) {
			e.preventDefault()
			bulk.exitMode()
			return
		}
		const pos = findCardPosition(focusedCardId.value)
		if (e.key === 'x' && canEditBoard.value
			&& (boardTile || (navPending && target === document.body))
			&& (navPending || Number(target.dataset.cardId) === focusedCardId.value)
			&& pos && !isStackCollapsed(sortedStacks.value[pos.stackIdx].id)) {
			e.preventDefault()
			bulk.enterMode()
			bulk.toggle(focusedCardId.value)
			return
		}
	}

	// Vim-style aliases for the arrow navigation below. The typing-context
	// guard above has already bailed, so h/j/k/l still type normally in
	// inputs/textareas/contenteditables — here they only alias the arrows.
	const VIM_KEYS = { j: 'ArrowDown', k: 'ArrowUp', l: 'ArrowRight', h: 'ArrowLeft' }
	const key = VIM_KEYS[e.key] ?? e.key

	if (key === 'ArrowDown' || key === 'ArrowUp') {
		e.preventDefault()
		const pos = findCardPosition(focusedCardId.value)
		if (!pos) {
			// Seed to first card of the first non-empty stack
			const first = nonEmptyStacks.value[0]
			if (first) navigateTo(first.id, 0)
			return
		}
		const { stackIdx, cardIdx } = pos
		const stack = sortedStacks.value[stackIdx]
		const cards = cardsByStack.value.get(stack.id) ?? []
		const nextIdx = key === 'ArrowDown'
			? Math.min(cardIdx + 1, cards.length - 1)
			: Math.max(cardIdx - 1, 0)
		navigateTo(stack.id, nextIdx)
		return
	}

	if (key === 'ArrowRight' || key === 'ArrowLeft') {
		e.preventDefault()
		const pos = findCardPosition(focusedCardId.value)
		// Determine current stack index among NON-EMPTY stacks for left/right
		const ne = nonEmptyStacks.value
		if (!ne.length) return
		let neIdx
		if (!pos) {
			neIdx = key === 'ArrowRight' ? 0 : ne.length - 1
		} else {
			const curStackId = sortedStacks.value[pos.stackIdx].id
			neIdx = ne.findIndex((s) => s.id === curStackId)
			if (neIdx === -1) neIdx = 0
			neIdx = key === 'ArrowRight'
				? Math.min(neIdx + 1, ne.length - 1)
				: Math.max(neIdx - 1, 0)
		}
		const targetStack = ne[neIdx]
		const targetCards = cardsByStack.value.get(targetStack.id) ?? []
		// Clamp card index to new stack's length
		const clampedCardIdx = pos ? Math.min(pos.cardIdx, targetCards.length - 1) : 0
		navigateTo(targetStack.id, clampedCardIdx)
		return
	}

	if (key === 'n') {
		e.preventDefault()
		// Focus composer of the focused card's stack, or first stack
		const pos = findCardPosition(focusedCardId.value)
		let stackId
		if (pos) {
			stackId = sortedStacks.value[pos.stackIdx].id
		} else {
			const first = sortedStacks.value[0]
			if (!first) return
			stackId = first.id
		}
		const col = columnRefs.get(stackId)
		if (col?.focusComposer()) {
			navSeq++
			navPending = false
		}
		return
	}

	if (key === 'e') {
		e.preventDefault()
		if (focusedCardId.value == null) return
		if (relationPicking.value) {
			if (!target.matches('.card-tile') || !stacksWrapRef.value?.contains(target)) return
			returnFromRelationPicker(focusedCardId.value)
			return
		}
		router.push({
			name: 'card-modal',
			params: { id: props.id, cardId: focusedCardId.value },
		})
		return
	}

	if (key === 'd') {
		e.preventDefault()
		// Read-only members: same gate as the column actions menu and card drag
		// (#9897). j/k still move the focus ring, so without this a viewer could
		// fire a PATCH the server can only answer with 403 "Access denied" (#9978).
		if (!canEditBoard.value) return
		if (focusedCardId.value == null) return
		const id = focusedCardId.value
		// Look up current done state from cardsByStack cache
		let isDone = false
		outer: for (const cards of cardsByStack.value.values()) {
			for (const c of cards) {
				if (c.id === id) {
					isDone = Number(c.doneAt) > 0
					break outer
				}
			}
		}
		apiUpdateCard(id, { done: !isDone })
			.then(() => {
				// A shortcut that worked retires the previous shortcut's banner
				// (#10008) — otherwise the manual × is the only way out, and the
				// board goes on reporting a failed action while the same key is
				// visibly working again.
				shortcutError.value = ''
				// Done-state changes My Tasks membership (#3766, #9859).
				// SUCCESS path, not .finally(): the optimistic call sites invalidate
				// from onSettled because they patched the cache up front and must
				// resync after a rollback. This branch patches nothing locally, so a
				// refused write leaves nothing stale — refetching every cross-board
				// feed after a 403 would be pure waste (#9978).
				//
				// The trade: a write that LANDS but fails client-side (a proxy
				// timeout, a 5xx after commit, a dropped response) now skips the
				// cross-board resync. Self-limiting and worth it — .finally() below
				// still invalidates the board query, and the feeds poll on their own
				// 60s interval — where invalidating from .finally() wasted a full
				// cross-board read after every refused write.
				invalidateCrossBoardFeeds(queryClient)
			},
			// Second argument, deliberately, rather than a chained .catch(): an
			// onRejected passed to .then() sees only the request's own failure. A
			// chained .catch() would ALSO catch a throw out of the success handler
			// above and paint "Failed to update the card." over a write that
			// actually succeeded.
			(err) => {
				shortcutError.value =
					err?.response?.data?.error || t('kanso', 'Failed to update the card.')
			})
			.finally(() => {
				queryClient.invalidateQueries({ queryKey: boardQueryKey(props.id) })
			})
		return
	}

	// Keys 1–4 set priority on the focused card (1=Low, 2=Med, 3=High, 4=Urgent).
	// Key 0 clears priority (sets to None). Skip when no card is focused.
	if ((key === '0' || key === '1' || key === '2' || key === '3' || key === '4') && focusedCardId.value != null) {
		e.preventDefault()
		// Read-only members: see the 'd' branch above (#9978).
		if (!canEditBoard.value) return
		const priority = Number(key)
		const id = focusedCardId.value
		apiUpdateCard(id, { priority })
			.then(() => {
				// Clear a previous shortcut's banner on success (#10008), as in 'd'.
				shortcutError.value = ''
				// Priority is a My Work sort key and a View filter facet, so the
				// quick-set has to reach the cross-board feeds too (#9859, #9898).
				// Deliberately NOT routed through usePriority: that composable
				// resolves its card id lazily inside onError/onSettled, so a j/k
				// focus move mid-PATCH would roll back the wrong card. The plain
				// promise chain here closes over the id captured at keypress.
				// SUCCESS path, not .finally(), for the same reason as 'd' (#9978),
				// and with the same trade recorded there.
				invalidateCrossBoardFeeds(queryClient)
			},
			// onRejected as .then()'s second argument, not a chained .catch() —
			// see the 'd' branch above.
			(err) => {
				shortcutError.value =
					err?.response?.data?.error || t('kanso', 'Failed to set priority.')
			})
			.finally(() => {
				queryClient.invalidateQueries({ queryKey: boardQueryKey(props.id) })
			})
		return
	}
}

// Publish the toolbar height as a CSS var so the (teleported) settings panel can
// dock BELOW the toolbar instead of over it — otherwise the panel covers the gear
// button and a second gear click can't toggle it closed.
let toolbarResizeObserver = null
function onHeaderResize() {
	if (!headerRef.value) return
	document.documentElement.style.setProperty('--kanso-board-toolbar-height', `${headerRef.value.offsetHeight}px`)
	// Header width is parent-driven (flex-shrink:0), so toggling isNarrow doesn't
	// change it — no observer feedback loop.
	isNarrow.value = headerRef.value.offsetWidth < NARROW_HEADER_PX
}

onMounted(() => {
	// Apply any filter params already in the URL (a shared link opened cold).
	applyUrlToFilter()

	// First-run keyboard-shortcut discoverability nudge (#3413).
	loadShortcutsHint()

	document.addEventListener('keydown', handleKeydown)

	if (headerRef.value && typeof ResizeObserver !== 'undefined') {
		toolbarResizeObserver = new ResizeObserver(onHeaderResize)
		toolbarResizeObserver.observe(headerRef.value)
	}
	onHeaderResize()

	const cleanups = [
		monitorForElements({
			canMonitor: ({ source }) => source.data.type === 'card',
			onDrop({ source, location }) {
				if (relationPicking.value) return
				const { cardId, stackId: sourceStackId } = source.data
				// The dragged card's current parent (#5885). Rides the drag payload so
				// a drop can tell "nest under X" from "take this sub-card out".
				const sourceParentId = source.data.parentCardId ?? null

				// Walk drop targets innermost-first to find what we landed on
				const targets = location.current.dropTargets
				if (!targets.length) return

				let targetStackId = null
				let afterCardId = null
				let optimisticKey = null

				// Find card-level target (innermost) and column-level target
				const cardTarget = targets.find((t) => t.data.type === 'card')
				const columnTarget = targets.find((t) => t.data.type === 'column')

				// Swimlane guard (#3406): within-lane card reordering / cross-stack
				// moves are allowed, but a CROSS-LANE drop would change the grouping
				// field (reassign label/assignee/priority) - a documented v1 stretch
				// that is disabled. laneKey is '' when swimlanes are off, so this is a
				// no-op on the flat board. Reject when source and target lanes differ.
				const sourceLaneKey = source.data.laneKey ?? ''
				const targetLaneKey = (cardTarget?.data.laneKey ?? columnTarget?.data.laneKey) ?? ''
				if (sourceLaneKey !== targetLaneKey) return

				if (sortMode.value !== 'manual') {
					const sortedTargetStackId = (cardTarget ?? columnTarget)?.data.stackId
					if (sortedTargetStackId == null || sortedTargetStackId === sourceStackId) return
					applyCardDrop({
						cardId,
						sourceParentId,
						parentChange: null,
						move: { cardId, targetStackId: sortedTargetStackId, ...manualOrderPlacement(cardId, sortedTargetStackId) },
					}).catch(() => {
						showWarning(t('kanso', 'Failed to move card. Please try again.'))
					})
					return
				}

				// Nest branch (#5885): the pointer was in the target card's centre
				// band, which only offers itself when the server would accept the
				// relation. This is a parent change, NOT a reorder, so it skips the
				// move resolution entirely.
				if (cardTarget && cardTarget.data.dropMode === 'nest') {
					nestCard(cardId, cardTarget.data, sourceStackId, sourceParentId)
					return
				}

				if (cardTarget) {
					const edge = extractClosestEdge(cardTarget.data)
					const targetCardId = cardTarget.data.cardId
					const targetStackId2 = cardTarget.data.stackId
					targetStackId = targetStackId2

					// Resolve neighbors as if the dragged card were already
					// removed - otherwise dropping on the top edge of the card
					// below yields the dragged card as its own anchor (400).
					const stackCards = (cardsByStack.value.get(targetStackId2) ?? [])
						.filter((c) => c.id !== cardId)
					const targetIdx = stackCards.findIndex((c) => c.id === targetCardId)
					const targetCard = stackCards[targetIdx]

					if (!targetCard) return // stale, or dropped onto itself

					if (edge === 'top') {
						// Insert before targetCard
						const prevCard = targetIdx > 0 ? stackCards[targetIdx - 1] : null
						afterCardId = prevCard?.id ?? null
						try {
							optimisticKey = prevCard
								? between(prevCard.sortKey, targetCard.sortKey)
								: before(targetCard.sortKey)
						} catch {
							// Keys too close or overflow; fall back to server truth via invalidation
							optimisticKey = targetCard.sortKey // will be fixed on reconcile
						}
					} else {
						// Insert after targetCard (bottom edge)
						const nextCard = targetIdx < stackCards.length - 1 ? stackCards[targetIdx + 1] : null
						afterCardId = targetCard.id
						try {
							optimisticKey = nextCard
								? between(targetCard.sortKey, nextCard.sortKey)
								: after(targetCard.sortKey)
						} catch {
							optimisticKey = targetCard.sortKey
						}
					}
				} else if (columnTarget) {
					// Drop on empty column space → append to end (excluding the
					// dragged card so it can't become its own anchor)
					targetStackId = columnTarget.data.stackId
					const stackCards = (cardsByStack.value.get(targetStackId) ?? [])
						.filter((c) => c.id !== cardId)
					const lastCard = stackCards.length > 0 ? stackCards[stackCards.length - 1] : null
					afterCardId = lastCard?.id ?? null
					try {
						optimisticKey = lastCard ? after(lastCard.sortKey) : initial()
					} catch {
						optimisticKey = initial()
					}
				} else {
					return // No valid target
				}

				// No-op guard: check if card is already in this position. A drop that
				// only changes the LEVEL (dragging a sub-card out onto the very slot
				// it already occupies) still has work to do, so this suppresses the
				// move, not the whole drop.
				let samePosition = false
				if (targetStackId === sourceStackId) {
					const stackCards = cardsByStack.value.get(targetStackId) ?? []
					const draggedIdx = stackCards.findIndex((c) => c.id === cardId)
					const cardBefore = draggedIdx > 0 ? stackCards[draggedIdx - 1] : null
					const currentAfterCardId = cardBefore?.id ?? null
					samePosition = currentAfterCardId === afterCardId
				}

				// The parent the drop position implies, when the view renders the
				// hierarchy (list view only — see reorderParentChange). On the kanban
				// board this is always null: a sub-card is an ordinary-looking tile
				// there, so a reorder or a column move must never silently break the
				// relation. Detaching stays an explicit action in the card's detail
				// panel on both surfaces.
				const parentChange = (cardTarget ?? columnTarget)?.data.parentChange ?? null
				if (parentChange === null && samePosition) return

				applyCardDrop({
					cardId,
					sourceParentId,
					parentChange,
					move: samePosition ? null : { cardId, targetStackId, afterCardId, optimisticKey },
				}).catch(() => {
					// The mutation surfaces its own failure; this only keeps an
					// unexpected throw from escaping the drag callback as an
					// unhandled rejection.
					showWarning(t('kanso', 'Failed to move card. Please try again.'))
				})
			},
		}),
		// Stack reordering: header-dragged columns dropped on another column's
		// left/right edge. Single-flight plain optimistic patch (no queue) -
		// stack moves are rare compared to card moves.
		monitorForElements({
			canMonitor: ({ source }) => source.data.type === 'stack',
			onDrop({ source, location }) {
				if (relationPicking.value) return
				const draggedStackId = source.data.stackId

				const stackTarget = location.current.dropTargets.find((t) => t.data.type === 'stack')
				if (!stackTarget) return

				const edge = extractClosestEdge(stackTarget.data)
				const targetStackId = stackTarget.data.stackId

				// Resolve neighbours as if the dragged stack were already removed -
				// otherwise dropping on the near edge of an adjacent column yields
				// the dragged stack as its own anchor (400).
				const stacks = sortedStacks.value.filter((s) => s.id !== draggedStackId)
				const targetIdx = stacks.findIndex((s) => s.id === targetStackId)
				const targetStack = stacks[targetIdx]
				if (!targetStack) return // stale, or dropped onto itself

				// left edge → land before target (after its predecessor);
				// right edge → land after the target itself.
				const afterStack = edge === 'left'
					? (targetIdx > 0 ? stacks[targetIdx - 1] : null)
					: targetStack
				const afterStackId = afterStack?.id ?? null

				// No-op guard: already directly after that anchor
				const all = sortedStacks.value
				const draggedIdx = all.findIndex((s) => s.id === draggedStackId)
				if (draggedIdx === -1) return
				const currentAfterId = draggedIdx > 0 ? all[draggedIdx - 1].id : null
				if (currentAfterId === afterStackId) return

				// Optimistic client-side sort key, mirroring the card path
				let optimisticKey
				try {
					if (afterStack === null) {
						optimisticKey = stacks.length > 0 ? before(stacks[0].sortKey) : initial()
					} else if (edge === 'left') {
						optimisticKey = between(afterStack.sortKey, targetStack.sortKey)
					} else {
						const nextStack = targetIdx < stacks.length - 1 ? stacks[targetIdx + 1] : null
						optimisticKey = nextStack
							? between(targetStack.sortKey, nextStack.sortKey)
							: after(targetStack.sortKey)
					}
				} catch {
					// Keys too close or overflow; server truth arrives on reconcile
					optimisticKey = targetStack.sortKey
				}

				const key = boardQueryKey(props.id)
				const patchStackKey = (sortKey) => {
					queryClient.setQueryData(key, (old) => {
						if (!old) return old
						return {
							...old,
							stacks: old.stacks.map((s) =>
								s.id === draggedStackId ? { ...s, sortKey } : s,
							),
						}
					})
				}

				// Cancel in-flight board fetches so they can't clobber the patch
				queryClient.cancelQueries({ queryKey: key })
				// Snapshot the prior board so a failed move reverts immediately
				// (mirrors the snapshot-in-onMutate → restore-in-onError pattern),
				// rather than waiting on a refetch round-trip.
				const previousBoard = queryClient.getQueryData(key)
				patchStackKey(optimisticKey)

				apiMoveStack(draggedStackId, afterStackId)
					.then((updated) => {
						patchStackKey(updated.sortKey)
						// Same as the shortcuts (#10008): success retires the banner.
						shortcutError.value = ''
					})
					.catch((err) => {
						const serverError = err?.response?.data?.error
						shortcutError.value = serverError === 'rebalance_required'
							? t('kanso', 'Board ordering needs a refresh.')
							: t('kanso', 'Failed to move stack. Please try again.')
						if (previousBoard !== undefined) {
							queryClient.setQueryData(key, previousBoard)
						}
						queryClient.invalidateQueries({ queryKey: key })
					})
			},
		}),
	]

	// Auto-scroll the horizontal stacks container
	if (stacksWrapRef.value) {
		cleanups.push(
			autoScrollForElements({
				element: stacksWrapRef.value,
			}),
		)
	}

	boardCleanup = combine(...cleanups)
})

onUnmounted(() => {
	document.removeEventListener('keydown', handleKeydown)
	boardCleanup()
	if (toolbarResizeObserver) {
		toolbarResizeObserver.disconnect()
		toolbarResizeObserver = null
	}
	document.documentElement.style.removeProperty('--kanso-board-toolbar-height')
})

function goBack() {
	router.push({ name: 'board-list' })
}

function goToStats() {
	router.push({ name: 'board-stats', params: { id: props.id } })
}

function goToArchived() {
	router.push({ name: 'board-archived', params: { id: props.id } })
}

function goToTrash() {
	router.push({ name: 'board-trash', params: { id: props.id } })
}

// The single, view-agnostic column create. The kanban composer below and the
// list view's own composer (#9853) both go through it, so a column created from
// either surface is the same single-row insert reconciled by the same board
// invalidation — and appears (and becomes a drop target) without a reload.
async function handleCreateStack(title) {
	await createStack.mutateAsync({ boardId: Number(props.id), title })
}

async function submitNewStack() {
	const title = newStackTitle.value.trim()
	if (!title) return
	stackError.value = ''
	try {
		await handleCreateStack(title)
		newStackTitle.value = ''
	} catch (err) {
		stackError.value =
			err?.response?.data?.error || t('kanso', 'Failed to create stack.')
	}
}

// On-demand column composer revealed from the ⋯ More menu. Kept off the board by
// default (was a persistent trailing input); shown when revealed here or when the
// board is empty (onboarding). Esc / empty-blur collapses it.
const showAddColumn = ref(false)
const addColumnInputRef = ref(null)
// The mounted BoardListView, when list view is the active one. Its composer is
// the other target of the single "Add column" menu action (#9853).
const listViewRef = ref(null)

// The single source of truth for "Add column" (#9853, #9856). Creating a column
// needs somewhere to type the name, and only two of the view states render such
// a composer:
//   'track' — the flat kanban board, whose composer sits at the end of the
//             columns row (`addColumnInputRef` below);
//   'list'  — list view, which owns its own composer (`focusAddColumn()`).
// Swimlane and timeline are projections over the board's columns and render no
// composer at all, so the target is null there. Both the menu item's visibility
// (`canAddColumn`) and the click handler's dispatch read this one value, which
// is what keeps the affordance from ever being offered where it would silently
// do nothing. A view that grows a composer only has to be added here.
const addColumnTarget = computed(() => {
	if (viewMode.value === 'list') return 'list'
	if (viewMode.value === 'board' && swimlaneMode.value === 'none') return 'track'
	return null
})
const canAddColumn = computed(() => canEditBoard.value && addColumnTarget.value !== null)

function revealAddColumn() {
	stackError.value = ''
	if (addColumnTarget.value === 'list') {
		listViewRef.value?.focusAddColumn()
		return
	}
	// Guard the fall-through too: the menu item is hidden without a target, but a
	// stale menu (or a view switched while it was open) must not reveal the track
	// composer inside a hidden subtree.
	if (addColumnTarget.value !== 'track') return
	showAddColumn.value = true
	nextTick(() => {
		// Scroll the composer into view (it sits at the far right of the columns row)
		// and focus it so the user can type immediately.
		addColumnInputRef.value?.scrollIntoView?.({ inline: 'end', block: 'nearest' })
		addColumnInputRef.value?.focus()
	})
}

function collapseAddColumn() {
	showAddColumn.value = false
	newStackTitle.value = ''
	stackError.value = ''
}

// Blur collapses the on-demand composer only when it's empty; a non-empty draft
// stays open (mirrors the card composer) so a stray blur doesn't lose typing. The
// empty-board onboarding composer never collapses (there's nothing to collapse to).
function onAddColumnBlur() {
	if (showAddColumn.value && newStackTitle.value.trim() === '') {
		showAddColumn.value = false
	}
}

async function handleCreateCard(stackId, title, duedate = null, allDay = false) {
	// Only carry a due date when a natural-date token resolved to one (#3416);
	// a plain create stays the exact same payload as before (back-compat).
	const payload = { stackId, title }
	if (duedate) {
		payload.duedate = duedate
		payload.allDay = allDay
	}
	return await createCard.mutateAsync(payload)
}

// Fetch the board's card templates for the composer picker (#3409). Lazily
// called when a column's "from template" menu opens.
async function handleFetchTemplates() {
	return apiFetchCardTemplates(boardId.value)
}

// Create a new card in stackId pre-filled from a template (#3409), then refetch
// the board so the fresh card appears (database-first).
async function handleCreateFromTemplate(stackId, templateId) {
	const created = await apiCreateCardFromTemplate(templateId, stackId)
	queryClient.invalidateQueries({ queryKey: boardQueryKey(boardId.value) })
	return created
}

async function handleDeleteStack(stackId) {
	await deleteStack.mutateAsync(stackId)
}

async function handleRestoreStack(stackId) {
	await restoreStack.mutateAsync(stackId)
}

async function handleRenameStack(stackId, title) {
	await updateStack.mutateAsync({ stackId, data: { title } })
}

async function handleSetRole(stackId, role) {
	await updateStack.mutateAsync({ stackId, data: { role } })
}

async function handleSetWip(stackId, wipLimit) {
	await updateStack.mutateAsync({ stackId, data: { wipLimit } })
}

async function handleSetColor(stackId, color) {
	await updateStack.mutateAsync({ stackId, data: { color } })
}

// Column description (#10474). '' is sent as-is — the server trims it and
// treats an empty value as "no description", which is how the field is cleared.
async function handleSetDescription(stackId, description) {
	await updateStack.mutateAsync({ stackId, data: { description } })
}

// ── Multi-select / bulk actions ───────────────────────────────────────────────

/**
 * Called by StackColumn when a card tile emits 'select' in multi-select mode.
 * Shift-click selects the range from the last selection to this card; plain
 * click toggles the card in/out of the selection.
 *
 * @param {{ id: number, shiftKey: boolean }} payload
 */
function handleCardSelect({ id, shiftKey }) {
	if (relationPicking.value) {
		returnFromRelationPicker(id)
		return
	}
	if (shiftKey) {
		const orderedIds = allVisibleCards.value.map((c) => c.id)
		bulk.selectRange(orderedIds, id)
	} else {
		bulk.toggle(id)
	}
}

/**
 * Run one bulk action over the current selection. On success, surface a short
 * toast summarizing how many cards were applied vs. skipped (cards the caller
 * can't edit / that vanished are skipped server-side, not fatal); on failure,
 * show the server error in the board's error banner.
 *
 * @param {string} action - one of the fixed bulk actions
 * @param {object} params - action-specific params
 */
async function runBulkAction(action, params) {
	try {
		const result = await bulk.apply(action, params)
		// Same as the shortcuts (#10008): success retires the banner. All four
		// writers of shortcutError share that one ref, so it is latest-outcome-
		// wins between them — clearing on only some of them would be harder to
		// reason about than the bug was. (moveError is a separate ref that wins
		// the OR at the banner, and clears on its own success.)
		shortcutError.value = ''
		const okCount = result?.ok?.length ?? 0
		const skippedCount = result?.skipped?.length ?? 0
		if (skippedCount > 0) {
			showWarning(t('kanso', '{ok} updated, {skipped} skipped', { ok: okCount, skipped: skippedCount }))
		} else if (okCount > 0) {
			showSuccess(t('kanso', '{ok} cards updated', { ok: okCount }))
		}
	} catch (err) {
		shortcutError.value = err?.response?.data?.error || t('kanso', 'Bulk action failed.')
		// A big selection is applied in chunks (#10435), so a failure part-way
		// through still changed everything before it. Say so — the selection stays
		// put, and "failed" alone would read as "nothing happened".
		const partialOk = err?.partial?.ok?.length ?? 0
		if (partialOk > 0) {
			showWarning(t('kanso', '{ok} cards updated before the action failed', { ok: partialOk }))
		}
	}
}

const onBulkMove = (stackId) => runBulkAction('move', { targetStackId: stackId })
const onBulkAddLabel = (labelId) => runBulkAction('add_label', { labelId })
const onBulkRemoveLabel = (labelId) => runBulkAction('remove_label', { labelId })
const onBulkAssign = (userId) => runBulkAction('assign_user', { userId })
const onBulkSetDue = (due) => runBulkAction('set_due_date', { duedate: due })
const onBulkSetStatus = (status) => runBulkAction('set_status', { status })
const onBulkArchive = () => runBulkAction('archive', {})

// Unfiltered payload on purpose: selected cards hidden by the filter are still copied.
async function onBulkCopyIds() {
	const cards = boardData.value?.cards ?? []
	const prefix = boardData.value?.board?.prefix
	const refs = sortedStacks.value
		.flatMap((s) => sortCards(cards.filter((c) => c.stackId === s.id && !c.archived && bulk.isSelected(c.id))))
		.map((c) => humanId(prefix, c.boardSeq))
		.filter(Boolean)
	if (refs.length === 0) {
		showWarning(t('kanso', 'None of the selected cards has an ID yet.'))
		return
	}
	try {
		if (!navigator.clipboard?.writeText) {
			showError(t('kanso', 'Clipboard is not available in this context.'))
			return
		}
		await navigator.clipboard.writeText(refs.join(' '))
		showSuccess(n('kanso', '%n ID copied.', '%n IDs copied.', refs.length))
	} catch (err) {
		showError(t('kanso', 'Could not copy to clipboard.'))
	}
}
const onBulkDelete = () => runBulkAction('delete', {})

// ── Column-level archive-all (#10430) ─────────────────────────────────────────

/**
 * Warn about the cards a bulk pass did not apply. A skip is a per-card refusal
 * (not editable any more, vanished), which the undo toast's count alone would
 * hide — so it gets its own toast, matching runBulkAction's wording.
 *
 * @param {{ok: number[], skipped: object[]}} summary - merged per-card summary
 */
function warnOnSkipped(summary) {
	if (summary.skipped.length === 0) return
	showWarning(t('kanso', '{ok} updated, {skipped} skipped', {
		ok: summary.ok.length,
		skipped: summary.skipped.length,
	}))
}

/**
 * Archive every card the column currently SHOWS — i.e. the filter-visible set,
 * the same cards "select all → archive selected" would have hit. Deliberately
 * reuses the existing bulk endpoint rather than adding a column-scoped one, so
 * the per-card ACL, change log and realtime deltas stay exactly as they are.
 * Returns the summary so StackColumn can offer an undo over the archived ids.
 *
 * On a partial failure it still RETURNS the cards that landed rather than
 * throwing them away: the undo is the whole reason this action ships without a
 * confirm dialog. (The Archived page can restore a whole selection since #10440,
 * but that is a trip through another view — the undo is still the cheap way
 * back.)
 *
 * DESIGN DECISION (#10438) — scoped to what the actor can see, on purpose, and
 * the hidden remainder is NOT reported. `cardsForStack` derives from
 * `boardData.cards`, which BoardController already filtered through
 * CardMapper::findSummariesByBoard(…, $viewer); cards the actor may not see
 * never enter this request, so they appear in neither `ok` nor `skipped`. That
 * is correct, not a hole — a forged hidden id is refused by CardVisibilityGuard
 * and comes back as `not_found`, never `forbidden`.
 *
 * Telling the user "and N more you can't see" is REFUSED: that count is exactly
 * the existence oracle the visibility rule exists to deny, and
 * tests/unit/Service/LeakMatrixTest.php pins it in as many words ("a count is a
 * leak surface of its own", testVisibleCountsPerViewerMatchTheMatrix). Honesty
 * is bought in the label instead — the menu entry names the number it will
 * archive rather than claiming "all" — so do not re-propose a hidden-card count.
 *
 * @param {number} stackId - the column to empty
 * @return {Promise<{ok: number[], skipped: object[]}>} merged summary
 */
async function handleArchiveAllInStack(stackId) {
	const cardIds = cardsForStack(stackId).map((c) => c.id)
	if (cardIds.length === 0) return { ok: [], skipped: [] }
	try {
		// Not bulk.apply(): that one runs over — and then clears — the SELECTION,
		// and this action is a column action available outside selection mode.
		const result = await bulk.applyToIds(cardIds, 'archive')
		shortcutError.value = ''
		// The undo toast (in StackColumn) already carries the success count; only
		// the skipped cards are news the user would not otherwise see.
		warnOnSkipped(result)
		return result
	} catch (err) {
		shortcutError.value = err?.response?.data?.error || t('kanso', 'Bulk action failed.')
		const partial = err?.partial ?? { ok: [], skipped: [] }
		// Some chunks may have committed before the failure — hand them back so the
		// undo still covers them. The banner above already reports the failure.
		return partial
	}
}

/**
 * Select every card the column currently SHOWS (#10485) — the column-scoped
 * counterpart to archive-all, and the answer to "I don't want to tick 40 cards
 * one at a time". Same source of truth: `cardsForStack` is the filter-visible,
 * non-archived set, so a filtered column selects exactly what it displays, and
 * cards outside the virtualized window are included (the virtualizer only
 * indexes into this array — it never shortens it).
 *
 * Arms multi-select mode first so the action works straight from the ⋯ menu;
 * today the only other way in is the board's ⋯ More menu.
 *
 * ADDITIVE on purpose: a selection already built elsewhere on the board is
 * extended, not replaced — the same semantics as a shift-range.
 *
 * @param {number} stackId - the column whose visible cards to select
 */
function handleSelectAllInStack(stackId) {
	const cardIds = cardsForStack(stackId).map((c) => c.id)
	if (cardIds.length === 0) return
	bulk.enterMode()
	bulk.addMany(cardIds)
}

/**
 * Undo an archive-all: put the given cards back on the board.
 *
 * @param {number[]} cardIds - the ids the archive-all reported as archived
 */
async function handleUnarchiveCards(cardIds) {
	try {
		const result = await bulk.applyToIds(cardIds, 'unarchive')
		shortcutError.value = ''
		// A partially-applied undo leaves cards archived; the toast is already gone,
		// so this is the only place the user would hear about it.
		warnOnSkipped(result)
	} catch (err) {
		shortcutError.value = err?.response?.data?.error || t('kanso', 'Bulk action failed.')
	}
}
</script>

<style scoped>
/* Visually hidden but readable by screen readers (aria-live region). */
.board-view__sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	margin: -1px;
	padding: 0;
	overflow: hidden;
	clip: rect(0 0 0 0);
	clip-path: inset(50%);
	white-space: nowrap;
	border: 0;
}

.board-view {
	display: flex;
	flex-direction: column;
	height: 100%;
	overflow: hidden;
}

/* Board background (#3528): the chosen preset gradient sits BEHIND everything.
   The header is opaque (its own --color-main-background) and columns/cards ride
   on their own opaque surfaces, so the gradient only shows in the gutters while
   text stays readable. --board-background is set inline from the preset CSS. */
.board-view--has-background {
	background: var(--board-background);
}

/* One consolidated toolbar (variant 1a): a single opaque header row holding the
   back button, board title, then the right-aligned control cluster (search, view
   toggle, sort, swimlanes, filters, and the icon actions). A tighter gap groups
   the controls so they read as one bar rather than scattered buttons. */
.relation-picker-banner {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	padding: 10px 16px;
	background: var(--color-primary-element-light);
	color: var(--color-main-text);
}

.relation-picker-banner button {
	flex-shrink: 0;
}

.board-view__header {
	display: flex;
	align-items: center;
	gap: 8px;
	/* Extra left padding reserves room for the NcAppNavigation toggle, which is
	   pinned to the top-left of the app content area and would otherwise overlap
	   the "All boards" button. */
	padding: 10px 20px 10px 52px;
	border-bottom: 1px solid var(--color-border);
	background: var(--color-main-background);
	flex-shrink: 0;
	/* Sit above the right-docked settings panel (z-index 1800) so the toolbar
	   buttons (incl. the gear that toggles the panel) stay clickable and the
	   opaque header visually caps the panel below it. */
	position: relative;
	z-index: 1801;
}

.board-view__back {
	flex-shrink: 0;
}

.board-view__title {
	display: flex;
	align-items: center;
	gap: 10px;
	font-size: 1.2rem;
	font-weight: 700;
	color: var(--color-main-text);
	margin: 0;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.board-view__color-dot {
	flex-shrink: 0;
	width: 14px;
	height: 14px;
	border-radius: 50%;
}

.board-view__title-text {
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.board-view__title-skeleton {
	width: 200px;
	height: 20px;
	border-radius: 4px;
}

/* ── Board description (#173) ───────────────────────────────────────────────── */

/* The ⓘ beside the board title. Icon-only and tertiary so it reads as a hint
   attached to the title rather than another toolbar action competing with
   Display / Filter / ⋯. */
.board-view__description-btn {
	flex-shrink: 0;
}

/* Search box - pushed to the right edge of the title area via margin-left: auto */
.board-view__search {
	margin-left: auto;
	flex-shrink: 0;
}

/* Compact density toggle (#3415) — an icon button among the view controls. */
.board-view__density-toggle {
	flex-shrink: 0;
}

/* Filter bar - sits after the search box. The dropdown internals (label dots,
   priority dots) now live in BoardFilterBar.vue. */
.board-view__filter-menu {
	flex-shrink: 0;
}

.board-view__filter-error {
	color: var(--color-error-text);
	font-size: 0.8rem;
	flex-shrink: 0;
}

/* Settings gear button */
.board-view__settings-btn {
	flex-shrink: 0;
	margin-left: 4px;
}

.board-view__error {
	padding: 40px 24px;
	text-align: center;
	color: var(--color-error-text);
}

.board-view__error-msg {
	margin: 0 0 20px;
	color: var(--color-main-text);
	font-size: 1.05rem;
}

.board-view__error-actions {
	display: flex;
	justify-content: center;
	flex-wrap: wrap;
	gap: 10px;
}

.board-view__move-error {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 8px 24px;
	background: rgba(var(--color-error-rgb, 227, 0, 0), 0.1);
	color: var(--color-error-text);
	font-size: 0.875rem;
	flex-shrink: 0;
}

.board-view__move-error-dismiss {
	background: none;
	border: none;
	color: var(--color-error-text);
	cursor: pointer;
	font-size: 1.2rem;
	line-height: 1;
	padding: 0 4px;
}

/* Stacks scrollable row - the "sunken" board canvas (variant 1a). A recessed
   surface so the white/raised columns lift off it. When a custom board
   background gradient is active we stay transparent so the gradient shows
   through instead (see the --has-background override below). */
.board-view__stacks-wrap {
	display: flex;
	flex-direction: row;
	align-items: flex-start;
	gap: 16px;
	padding: 20px 24px;
	overflow-x: auto;
	overflow-y: hidden;
	flex: 1;
	background: var(--color-background-hover);
}

/* With a custom board background, let the gradient be the canvas. */
.board-view--has-background .board-view__stacks-wrap,
.board-view--has-background .board-view__swimlanes-wrap {
	background: transparent;
}

/* Swimlanes (grouped board): vertical scroll region holding stacked lanes.
   Each lane scrolls horizontally on its own; this wrapper scrolls vertically. */
.board-view__swimlanes-wrap {
	display: flex;
	flex-direction: column;
	overflow-y: auto;
	overflow-x: hidden;
	flex: 1;
	min-height: 0;
}

/* Give each lane's stacks row its own horizontal scroll so lanes stay aligned
   to the left edge while long boards scroll sideways independently. */
.board-view__swimlanes-wrap :deep(.swimlane__stacks) {
	overflow-x: auto;
}

.board-view__swimlanes-empty {
	padding: 24px;
	color: var(--color-text-maxcontrast);
}

/* The consolidated "More" overflow menu trigger. */
.board-view__more-menu {
	flex-shrink: 0;
}

/* Skeleton stacks */
.stack-skeleton {
	flex-shrink: 0;
	width: 280px;
	background: var(--color-main-background);
	border: 1px solid var(--color-border);
	border-radius: var(--border-radius-large);
	padding: 12px;
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.stack-skeleton__title {
	height: 18px;
	width: 60%;
	border-radius: 4px;
	margin-bottom: 4px;
}

.skeleton-card {
	height: 52px;
	border-radius: var(--border-radius);
	background: linear-gradient(90deg, var(--color-border) 25%, var(--color-background-hover) 50%, var(--color-border) 75%);
	background-size: 400px 100%;
	animation: shimmer 1.4s infinite linear;
}

@keyframes shimmer {
	0% { background-position: -400px 0; }
	100% { background-position: 400px 0; }
}

.skeleton-text {
	background: linear-gradient(90deg, var(--color-border) 25%, var(--color-background-hover) 50%, var(--color-border) 75%);
	background-size: 400px 100%;
	animation: shimmer 1.4s infinite linear;
}

/* Add stack */
.add-stack {
	flex-shrink: 0;
	width: 240px;
}

/* Empty-board first-column composer: a little breathing room so a fresh board
   reads as an intentional prompt rather than a stray input. */
.add-stack--empty {
	padding-top: 8px;
}

.add-stack__input {
	width: 100%;
	height: 36px;
	padding: 0 12px;
	border: 2px dashed var(--color-border);
	border-radius: var(--border-radius);
	background: transparent;
	color: var(--color-main-text);
	font-size: 0.875rem;
	transition: border-color 0.15s ease;
}

.add-stack__input:focus {
	outline: none;
	border-color: var(--color-primary);
	border-style: solid;
}

.add-stack__error {
	color: var(--color-error-text);
	font-size: 0.8rem;
	margin: 4px 0 0;
}

/* Empty-board onboarding hint (#3413): sits above the "Add stack" composer when
   the board has no columns yet. */
.add-stack__hint {
	color: var(--color-text-maxcontrast);
	font-size: 0.85rem;
	margin: 0 0 8px;
}

/* One-time keyboard-shortcut discoverability hint (#3413): a small, unobtrusive
   pill anchored bottom-left, out of the way of the bulk action bar (centered). */
.board-view__shortcuts-hint {
	position: fixed;
	right: 16px;
	bottom: 16px;
	/* Above the app content and the NC left nav so its trigger is clickable. */
	z-index: 2000;
	display: flex;
	align-items: center;
	gap: 4px;
	padding: 4px 4px 4px 12px;
	background: var(--color-main-background);
	border: 1px solid var(--color-border);
	border-radius: var(--border-radius-pill, 100px);
	box-shadow: var(--shadow-card-hover, 0 1px 4px rgba(0, 0, 0, 0.2));
	font-size: 0.85rem;
}

.board-view__shortcuts-hint-open {
	border: none;
	background: transparent;
	color: var(--color-main-text);
	font-size: 0.85rem;
	cursor: pointer;
	padding: 2px 0;
}

.board-view__shortcuts-hint-open:hover {
	color: var(--color-primary-element);
}

.board-view__shortcuts-hint-dismiss {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 24px;
	height: 24px;
	border: none;
	border-radius: 50%;
	background: transparent;
	color: var(--color-text-maxcontrast);
	font-size: 1.1rem;
	line-height: 1;
	cursor: pointer;
}

.board-view__shortcuts-hint-dismiss:hover {
	background: var(--color-background-hover);
	color: var(--color-main-text);
}

/* Keyboard shortcuts modal */
.shortcuts-modal {
	padding: 16px 24px 24px;
}

.shortcuts-modal__table {
	width: 100%;
	border-collapse: collapse;
}

.shortcuts-modal__table tr + tr td {
	padding-top: 10px;
}

.shortcuts-modal__key {
	width: 120px;
	padding-right: 16px;
	white-space: nowrap;
	vertical-align: top;
}

.shortcuts-modal__key kbd {
	display: inline-block;
	padding: 2px 7px;
	font-size: 0.8rem;
	font-family: monospace;
	background: var(--color-background-hover);
	border: 1px solid var(--color-border);
	border-radius: 4px;
	color: var(--color-main-text);
}

/* Archived cards badge button */
.board-view__archived-btn {
	flex-shrink: 0;
}

/* Trash button */
.board-view__trash-btn {
	flex-shrink: 0;
}

/* Quick-look preview click-away backdrop - transparent, sits just under the
   panel (panel z-index 2100) and above the board content. */
.card-preview-backdrop {
	position: fixed;
	inset: 0;
	z-index: 2099;
	background: transparent;
}
</style>
