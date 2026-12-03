// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import test from 'node:test'
import assert from 'node:assert/strict'
import { carryBoardFilterQuery } from '../../src/router/boardFilterQuery.js'

const board = (id, query = {}) => ({ name: 'board', path: `/board/${id}`, params: { id: String(id) }, query, hash: '' })
const modal = (id, cardId, query = {}) => ({ name: 'card-modal', path: `/board/${id}/card/${cardId}`, params: { id: String(id), cardId: String(cardId) }, query, hash: '' })

test('opening a card keeps the board filter', () => {
	assert.deepEqual(
		carryBoardFilterQuery(modal(7, 9), board(7, { fs: 'open', fl: '1,2', reveal: '3' })),
		{ path: '/board/7/card/9', query: { fs: 'open', fl: '1,2' }, hash: '' },
	)
})

test('closing a card keeps the board filter and the target query', () => {
	assert.deepEqual(
		carryBoardFilterQuery(board(7, { reveal: '9' }), modal(7, 9, { fs: 'open' })),
		{ path: '/board/7', query: { reveal: '9', fs: 'open' }, hash: '' },
	)
})

test('moving between cards on the same board keeps the filter', () => {
	assert.deepEqual(carryBoardFilterQuery(modal(7, 10), modal(7, 9, { fa: 'alice' }))?.query, { fa: 'alice' })
})

test('leaves navigation alone when the filter does not belong to the target', () => {
	assert.equal(carryBoardFilterQuery(board(8), board(7, { fs: 'open' })), undefined)
	assert.equal(carryBoardFilterQuery(modal(8, 9), board(7, { fs: 'open' })), undefined)
	assert.equal(carryBoardFilterQuery(board(7), { name: 'my-cards', path: '/my-tasks', params: {}, query: { fs: 'open' } }), undefined)
	assert.equal(carryBoardFilterQuery(modal(7, 9), undefined), undefined)
})

test('an explicit filter on the target wins', () => {
	assert.equal(carryBoardFilterQuery(board(7, { fd: 'overdue' }), modal(7, 9, { fs: 'open' })), undefined)
})

test('a query-only change on the same path can clear the filter', () => {
	assert.equal(carryBoardFilterQuery(board(7), board(7, { fs: 'open' })), undefined)
	assert.equal(carryBoardFilterQuery(modal(7, 9), modal(7, 9, { fs: 'open' })), undefined)
})

async function routerOn(start, resolveCardNavigation) {
	const { createRouter, createMemoryHistory } = await import('vue-router')
	const { installNavigationGuards } = await import('../../src/router/guards.js')
	const view = { render: () => null }
	const router = createRouter({
		history: createMemoryHistory(),
		routes: [{ path: '/board/:id', name: 'board', component: view, children: [{ path: 'card/:cardId', name: 'card-modal', component: view }] }],
	})
	installNavigationGuards(router, () => undefined, resolveCardNavigation)
	await router.push(start)
	return router
}

test('a card that moved to another board opens there without the old board filter', async () => {
	const router = await routerOn('/board/7?fl=1', async (cardId) => ({ cardId, boardId: 8 }))
	await router.push({ name: 'card-modal', params: { id: '7', cardId: '9' } })
	assert.equal(router.currentRoute.value.fullPath, '/board/8/card/9')
})

test('a card on the same board opens with the board filter through the real guards', async () => {
	const router = await routerOn('/board/7?fl=1', async (cardId) => ({ cardId, boardId: 7 }))
	await router.push({ name: 'card-modal', params: { id: '7', cardId: '9' } })
	assert.equal(router.currentRoute.value.fullPath, '/board/7/card/9?fl=1')
})
