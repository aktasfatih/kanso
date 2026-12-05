// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

export const SAVED_FILTERS_QUERY_KEY = ['saved-filters']

/** Store one board's list as returned by a save/delete, without letting an older in-flight refetch overwrite it. */
export async function writeBoardSavedFilters(queryClient, boardId, res) {
	const list = Array.isArray(res?.filters) ? res.filters : []
	await queryClient.cancelQueries({ queryKey: SAVED_FILTERS_QUERY_KEY })
	queryClient.setQueryData(SAVED_FILTERS_QUERY_KEY, (prev) => {
		const next = { ...(prev ?? {}) }
		if (list.length) next[String(boardId)] = list
		else delete next[String(boardId)]
		return next
	})
}
