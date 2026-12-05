// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { FILTER_QUERY_KEYS } from '../composables/useBoardFilters.js'

const BOARD_SURFACES = ['board', 'card-modal']

const hasFilterKey = (query) => FILTER_QUERY_KEYS.some((key) => query?.[key] != null)

/**
 * Keep a board's filter params while moving between that board and its card
 * modals, so opening or closing a card never silently clears the filter.
 */
export function carryBoardFilterQuery(to, from) {
	if (!BOARD_SURFACES.includes(to.name) || !BOARD_SURFACES.includes(from?.name)) return
	// Same path means a query-only edit (the filter bar itself), which may clear keys on purpose.
	if (to.path === from.path || String(to.params.id) !== String(from.params.id)) return
	if (!hasFilterKey(from.query) || hasFilterKey(to.query)) return
	const query = { ...to.query }
	for (const key of FILTER_QUERY_KEYS) {
		if (from.query[key] != null) query[key] = from.query[key]
	}
	return { path: to.path, query, hash: to.hash }
}
