// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import {
	fetchAllSavedFilters as apiFetchAll,
	saveSavedFilter as apiSave,
	deleteSavedFilter as apiDelete,
} from '../services/api.js'

export const SAVED_FILTERS_QUERY_KEY = ['saved-filters']

/** The current user's named board filters for every board, keyed by board id. */
export function useSavedFilters() {
	const queryClient = useQueryClient()

	const query = useQuery({
		queryKey: SAVED_FILTERS_QUERY_KEY,
		queryFn: apiFetchAll,
		refetchOnWindowFocus: true,
	})

	const setBoardList = (boardId, res) => {
		const list = Array.isArray(res?.filters) ? res.filters : []
		queryClient.setQueryData(SAVED_FILTERS_QUERY_KEY, (prev) => {
			const next = { ...(prev ?? {}) }
			if (list.length) next[String(boardId)] = list
			else delete next[String(boardId)]
			return next
		})
	}

	const save = useMutation({
		mutationFn: ({ boardId, name, filter }) => apiSave(boardId, name, filter),
		onSuccess: (res, { boardId }) => setBoardList(boardId, res),
	})

	const remove = useMutation({
		mutationFn: ({ boardId, name }) => apiDelete(boardId, name),
		onSuccess: (res, { boardId }) => setBoardList(boardId, res),
	})

	const forBoard = (boardId) => {
		const list = query.data.value?.[String(boardId)]
		return Array.isArray(list) ? list : []
	}

	return { ...query, save, remove, forBoard }
}
