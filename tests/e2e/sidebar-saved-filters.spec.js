// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { test, expect, api, ncLogin, boardUrl } from './helpers.js'

test.describe('Board filters survive the card modal and live in the sidebar', () => {
	const state = { boardId: 0, title: '', labelId: 0, labelledId: 0 }

	test.beforeAll(async () => {
		state.title = 'Sidebar filters ' + Math.floor(Date.now() / 1000)
		const board = await api.post('/boards', { title: state.title })
		state.boardId = board.id
		const stack = await api.post('/stacks', { boardId: board.id, title: 'To do' })
		const label = await api.post('/labels', { boardId: board.id, title: 'Frontend', color: '3498db' })
		state.labelId = label.id
		const labelled = await api.post('/cards', { stackId: stack.id, title: 'Labelled card' })
		await api.put(`/cards/${labelled.id}/labels/${label.id}`)
		state.labelledId = labelled.id
		await api.post('/cards', { stackId: stack.id, title: 'Unlabelled card' })
	})

	test.afterAll(async () => {
		if (!state.boardId) return
		await api.raw('DELETE', `/boards/${state.boardId}/saved-filters/${encodeURIComponent('Frontend only')}`).catch(() => {})
		await api.raw('DELETE', `/boards/${state.boardId}/saved-filters/${encodeURIComponent('Done only')}`).catch(() => {})
		await api.delete(`/boards/${state.boardId}`).catch(() => {})
	})

	const tile = (page, title) => page.locator('.card-tile__title', { hasText: title })

	test('marking a card done in the modal and closing it keeps the filter', async ({ page }) => {
		await ncLogin(page)
		await page.goto(`${boardUrl(state.boardId)}?fl=${state.labelId}`)
		await expect(tile(page, 'Labelled card')).toHaveCount(1)
		await expect(tile(page, 'Unlabelled card')).toHaveCount(0)

		await tile(page, 'Labelled card').click()
		await expect(page.locator('.card-modal__done-btn')).toBeVisible()
		expect(page.url()).toContain(`fl=${state.labelId}`)
		await page.locator('.card-modal__done-btn').click()
		await expect(page.locator('.card-modal__done-btn--done')).toBeVisible()
		await page.locator('.card-modal-modal .modal-container__close').click()

		await expect(page.locator('.card-modal-modal')).toHaveCount(0)
		await expect.poll(() => page.url()).toContain(`fl=${state.labelId}`)
		await expect(tile(page, 'Labelled card')).toHaveCount(1)
		await expect(tile(page, 'Unlabelled card')).toHaveCount(0)
	})

	test('saved filters are listed under their board in the sidebar and apply on click', async ({ page }) => {
		await api.put(`/boards/${state.boardId}/saved-filters`, { name: 'Frontend only', filter: { labels: [state.labelId] } })
		await api.put(`/boards/${state.boardId}/saved-filters`, { name: 'Done only', filter: { done: 'done' } })

		await ncLogin(page)
		await page.goto(boardUrl(state.boardId))
		await expect(tile(page, 'Unlabelled card')).toHaveCount(1)

		const boardItem = page.locator('[data-test="nav-board"]', { hasText: state.title })
		const frontend = boardItem.locator('[data-test="nav-saved-filter"]', { hasText: 'Frontend only' })
		await expect(frontend).toBeVisible()
		await expect(boardItem.locator('[data-test="nav-saved-filter"]', { hasText: 'Done only' })).toBeVisible()

		await frontend.locator('a').first().click()
		await expect.poll(() => page.url()).toContain(`fl=${state.labelId}`)
		await expect(tile(page, 'Unlabelled card')).toHaveCount(0)
		await expect(tile(page, 'Labelled card')).toHaveCount(1)
		await expect(frontend.locator('.app-navigation-entry.active')).toHaveCount(1)
		await expect(boardItem.locator('> .app-navigation-entry.active')).toHaveCount(0)

		await boardItem.locator('> .app-navigation-entry .icon-collapse').click()
		await expect(frontend).toBeHidden()
		await page.reload()
		await expect(tile(page, 'Labelled card')).toHaveCount(1)
		await expect(frontend).toBeHidden()
	})
})
