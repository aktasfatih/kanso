<!--
SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<NcAppNavigationItem
		:name="board.title"
		:href="hrefFor(boardLocation)"
		:active="boardActive"
		:allow-collapse="savedFilters.length > 0"
		:open="open"
		data-test="nav-board"
		@click="go($event, boardLocation)"
		@update:open="emit('update:open', $event)">
		<template #icon>
			<span
				class="nav-board__dot"
				:style="{ background: board.color ? '#' + board.color : 'var(--color-primary-element)' }" />
		</template>
		<template v-if="savedFilters.length > 0 && !open" #counter>
			<NcCounterBubble :count="savedFilters.length" />
		</template>
		<template #actions>
			<NcActionButton close-after-click @click="emit('toggle-pin', board)">
				<template #icon>
					<PinIcon v-if="board.pinned" :size="20" />
					<PinOutlineIcon v-else :size="20" />
				</template>
				{{ board.pinned ? t('kanso', 'Unpin board') : t('kanso', 'Pin board') }}
			</NcActionButton>
		</template>
		<template v-if="savedFilters.length > 0" #default>
			<NcAppNavigationItem
				v-for="view in savedFilters"
				:key="view.name"
				:name="view.name"
				:href="hrefFor(filterLocation(view))"
				:active="activeFilterName === view.name"
				data-test="nav-saved-filter"
				@click="go($event, filterLocation(view))">
				<template #icon>
					<FilterVariantIcon :size="18" />
				</template>
				<template #actions>
					<NcActionButton close-after-click @click="confirmDelete(view)">
						<template #icon>
							<DeleteOutlineIcon :size="20" />
						</template>
						{{ t('kanso', 'Delete') }}
					</NcActionButton>
				</template>
			</NcAppNavigationItem>
		</template>
	</NcAppNavigationItem>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { translate as t } from '@nextcloud/l10n'
import { emit as emitBus } from '@nextcloud/event-bus'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import NcAppNavigationItem from '@nextcloud/vue/components/NcAppNavigationItem'
import NcCounterBubble from '@nextcloud/vue/components/NcCounterBubble'
import { useIsMobile } from '@nextcloud/vue/composables/useIsMobile'
import PinIcon from 'vue-material-design-icons/Pin.vue'
import PinOutlineIcon from 'vue-material-design-icons/PinOutline.vue'
import FilterVariantIcon from 'vue-material-design-icons/FilterVariant.vue'
import DeleteOutlineIcon from 'vue-material-design-icons/DeleteOutline.vue'
import { filterToQuery, queryToFilter } from '../composables/useBoardFilters.js'

const props = defineProps({
	board: { type: Object, required: true },
	savedFilters: { type: Array, default: () => [] },
	open: { type: Boolean, default: false },
})
const emit = defineEmits(['update:open', 'toggle-pin', 'delete-filter'])

const route = useRoute()
const router = useRouter()
const isMobile = useIsMobile()

const boardLocation = computed(() => ({ name: 'board', params: { id: String(props.board.id) } }))
const filterLocation = (view) => ({ ...boardLocation.value, query: filterToQuery(view.filter ?? {}) })
const hrefFor = (location) => router.resolve(location).href

const onThisBoard = computed(() => (route.name === 'board' || route.name === 'card-modal')
	&& String(route.params.id) === String(props.board.id))

const canonical = (query) => JSON.stringify(queryToFilter(query))

const activeFilterName = computed(() => {
	if (!onThisBoard.value) return ''
	const current = canonical(route.query)
	return props.savedFilters.find((view) => canonical(filterToQuery(view.filter ?? {})) === current)?.name ?? ''
})

const boardActive = computed(() => onThisBoard.value && activeFilterName.value === '')

// Plain hrefs (not `to`) because a router link's active state ignores the query.
function go(event, location) {
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return
	event.preventDefault()
	router.push(location).catch(() => {})
	if (isMobile.value) emitBus('toggle-navigation', { open: false })
}

function confirmDelete(view) {
	// eslint-disable-next-line no-alert
	if (!window.confirm(t('kanso', 'Delete saved filter "{name}"?', { name: view.name }))) return
	emit('delete-filter', { boardId: props.board.id, name: view.name })
}
</script>

<style scoped>
.nav-board__dot {
	display: inline-block;
	width: 14px;
	height: 14px;
	border-radius: 50%;
	border: 1px solid var(--color-border-dark);
}
</style>
