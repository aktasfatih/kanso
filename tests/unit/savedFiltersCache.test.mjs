// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import test from 'node:test'
import assert from 'node:assert/strict'
import { QueryClient, QueryObserver } from '@tanstack/vue-query'
import { SAVED_FILTERS_QUERY_KEY, writeBoardSavedFilters } from '../../src/composables/savedFiltersCache.js'

test('a refetch already in flight cannot restore a deleted saved filter', async () => {
	const queryClient = new QueryClient()
	const old = { 7: [{ name: 'Mine', filter: { done: 'open' } }] }
	queryClient.setQueryData(SAVED_FILTERS_QUERY_KEY, old)
	let answer
	const refetch = queryClient.fetchQuery({
		queryKey: SAVED_FILTERS_QUERY_KEY,
		queryFn: () => new Promise((resolve) => { answer = resolve }),
		staleTime: 0,
	}).catch(() => {})

	await writeBoardSavedFilters(queryClient, 7, { filters: [] })
	answer(old)
	await refetch

	assert.deepEqual(queryClient.getQueryData(SAVED_FILTERS_QUERY_KEY), {})
	queryClient.clear()
})

test('a write replaces only its own board', async () => {
	const queryClient = new QueryClient()
	queryClient.setQueryData(SAVED_FILTERS_QUERY_KEY, { 3: [{ name: 'A', filter: {} }] })
	await writeBoardSavedFilters(queryClient, 7, { filters: [{ name: 'B', filter: { due: 'week' } }] })
	assert.deepEqual(queryClient.getQueryData(SAVED_FILTERS_QUERY_KEY), {
		3: [{ name: 'A', filter: {} }],
		7: [{ name: 'B', filter: { due: 'week' } }],
	})
	queryClient.clear()
})

test('a save during the first load still shows up for a mounted list', async () => {
	const queryClient = new QueryClient()
	let answer
	const observer = new QueryObserver(queryClient, {
		queryKey: SAVED_FILTERS_QUERY_KEY,
		queryFn: () => new Promise((resolve) => { answer = resolve }),
	})
	const unsubscribe = observer.subscribe(() => {})
	await new Promise((resolve) => setTimeout(resolve, 0))

	await writeBoardSavedFilters(queryClient, 7, { filters: [{ name: 'New', filter: {} }] })
	answer({})
	await new Promise((resolve) => setTimeout(resolve, 20))

	assert.deepEqual(observer.getCurrentResult().data, { 7: [{ name: 'New', filter: {} }] })
	unsubscribe()
	queryClient.clear()
})
