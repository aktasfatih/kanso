// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { test, expect, api, ncLogin, BASE } from './helpers.js'

test.describe('Display sort (#3442)', () => {
	const state = { boardId: 0 }
	// Created in this order → manual (fractional) order is Charlie, Alpha, Bravo.
	const created = ['Charlie', 'Alpha', 'Bravo']

	test.beforeAll(async () => {
		const board = await api.post('/boards', { title: 'Sort ' + Math.floor(Date.now() / 1000) })
		state.boardId = board.id
		const stack = await api.post('/stacks', { boardId: board.id, title: 'To do' })
		for (const title of created) {
			await api.post('/cards', { stackId: stack.id, title })
		}
	})

	test.afterAll(async () => {
		if (state.boardId) await api.delete(`/boards/${state.boardId}`).catch(() => {})
	})

	test('sorting by Title reorders the rows; Manual restores fractional order', async ({ page }) => {
		await ncLogin(page)
		await page.goto(`${BASE}/index.php/apps/kanso#/board/${state.boardId}`)
		await page.waitForSelector('.board-view__header', { timeout: 15_000 })

		// View + Sort now live in one Display popover. Pick an option then Escape to
		// close, so the next open() is deterministic (radios don't close the menu).
		const pick = async (name) => {
			await page.locator('.board-view__display-menu button').first().click()
			// Let the teleported popover settle before clicking (a click landing mid
			// open/re-render can miss the freshly-mounted radio).
			await page.waitForTimeout(400)
			await page.locator('.action-radio__text', { hasText: new RegExp('^' + name + '$') }).click()
			await page.waitForTimeout(150)
			await page.keyboard.press('Escape')
			await page.waitForTimeout(200)
		}

		// Switch to List view for a deterministic row order.
		await pick('List')
		await expect(page.locator('.board-list-row').first()).toBeVisible()

		const titles = () => page.locator('.board-list-row__title').allTextContents()

		// Manual order = creation (fractional) order.
		expect((await titles()).map((s) => s.trim())).toEqual(created)

		// Sort by Title → alphabetical.
		await pick('Title')
		await expect
			.poll(async () => (await titles()).map((s) => s.trim()))
			.toEqual(['Alpha', 'Bravo', 'Charlie'])

		// Back to Manual → fractional order restored (view-only sort, keys intact).
		await pick('Manual')
		await expect
			.poll(async () => (await titles()).map((s) => s.trim()))
			.toEqual(created)
	})
})

test('Last updated sorts newest first, persists direction, and follows remote updates without changing manual keys', async ({ page }) => {
	const board = await api.post('/boards', { title: `Recently updated ${Date.now()}` })
	try {
		await api.patch(`/boards/${board.id}`, { newCardsOnTop: false })
		const stack = await api.post('/stacks', { boardId: board.id, title: 'To do' })
		const cards = []
		for (const title of ['Original first', 'Original second', 'Original third']) {
			cards.push(await api.post('/cards', { stackId: stack.id, title }))
		}
		const originalKeys = cards.map(({ id, sortKey }) => ({ id, sortKey }))
		await expect.poll(() => Math.floor(Date.now() / 1000)).toBeGreaterThan(Math.max(...cards.map((card) => card.lastModified)))
		const updated = await api.patch(`/cards/${cards[1].id}`, { title: 'Newest second' })
		cards[1] = { ...cards[1], ...updated }
		await ncLogin(page)
		await page.goto(`${BASE}/index.php/apps/kanso#/board/${board.id}`)
		const pick = async (name) => {
			await page.locator('.board-view__display-menu button').first().click()
			const option = page.getByRole('menuitemradio', { name, exact: true })
			await expect(option).toBeVisible()
			await option.click()
			await page.keyboard.press('Escape')
		}
		const titles = () => page.locator('.board-list-row__title').allTextContents().then((rows) => rows.map((title) => title.trim()))
		const expected = (direction) => [...cards].sort((a, b) => direction * (a.lastModified - b.lastModified)
			|| (a.sortKey < b.sortKey ? -1 : a.sortKey > b.sortKey ? 1 : 0)).map((card) => card.title)
		await pick('List')
		await pick('Last updated')
		await expect.poll(titles).toEqual(expected(-1))
		expect(await page.evaluate((id) => localStorage.getItem(`kanso.sortDir.${id}`), board.id)).toBe('desc')
		await pick('Ascending')
		await expect.poll(titles).toEqual(expected(1))
		await page.reload()
		await expect.poll(titles).toEqual(expected(1))
		expect(await page.evaluate((id) => localStorage.getItem(`kanso.sortDir.${id}`), board.id)).toBe('asc')
		await pick('Descending')
		await expect.poll(titles).toEqual(expected(-1))
		await expect.poll(() => Math.floor(Date.now() / 1000)).toBeGreaterThan(Math.max(...cards.map((card) => card.lastModified)))
		const remote = await api.patch(`/cards/${cards[0].id}`, { title: 'Newest remote first' })
		cards[0] = { ...cards[0], ...remote }
		await expect.poll(titles, { timeout: 45_000 }).toEqual(expected(-1))
		await pick('Manual')
		await expect.poll(titles).toEqual(cards.map((card) => card.title))
		const current = await api.get(`/boards/${board.id}`)
		expect(current.cards.map(({ id, sortKey }) => ({ id, sortKey })).sort((a, b) => a.id - b.id)).toEqual(originalKeys.sort((a, b) => a.id - b.id))
	} finally {
		await api.delete(`/boards/${board.id}`).catch(() => {})
	}
})

test.describe('Dragging under a non-manual sort', () => {
	const state = { boardId: 0, todo: 0, done: 0, cards: {} }

	const keysOf = async () => {
		const board = await api.get(`/boards/${state.boardId}`)
		return Object.fromEntries(board.cards.map((c) => [c.title, { stackId: c.stackId, sortKey: c.sortKey }]))
	}

	async function drag(page, source, target, { release = true } = {}) {
		const from = await source.boundingBox()
		const to = await target.boundingBox()
		const [sx, sy] = [from.x + from.width / 2, from.y + from.height / 2]
		const [tx, ty] = [to.x + to.width / 2, to.y + to.height * 0.2]
		await page.mouse.move(sx, sy)
		await page.mouse.down()
		for (let i = 1; i <= 15; i++) {
			await page.mouse.move(sx + (tx - sx) * (i / 15), sy + (ty - sy) * (i / 15))
			await page.waitForTimeout(20)
		}
		await page.waitForTimeout(150)
		if (release) await page.mouse.up()
	}

	test.beforeAll(async () => {
		const board = await api.post('/boards', { title: 'SortedDrag ' + Date.now() })
		state.boardId = board.id
		await api.patch(`/boards/${board.id}`, { newCardsOnTop: false })
		state.todo = (await api.post('/stacks', { boardId: board.id, title: 'To do' })).id
		state.done = (await api.post('/stacks', { boardId: board.id, title: 'Done' })).id
		const make = async (stackId, title, priority) => {
			const card = await api.post('/cards', { stackId, title })
			await api.patch(`/cards/${card.id}`, { priority })
			state.cards[title] = card.id
		}
		await make(state.todo, 'Low', 1)
		await make(state.todo, 'Medium', 2)
		await make(state.todo, 'High', 3)
		await make(state.done, 'Done none', 0)
		await make(state.done, 'Done urgent', 4)
	})

	test.afterAll(async () => {
		if (state.boardId) await api.delete(`/boards/${state.boardId}`).catch(() => {})
	})

	test('a card moves to another column, renders in sort order and joins the end of the manual order', async ({ page }) => {
		await ncLogin(page)
		await page.evaluate((id) => {
			localStorage.setItem(`kanso.viewMode.${id}`, 'board')
			localStorage.setItem(`kanso.sortMode.${id}`, 'priority')
			localStorage.removeItem(`kanso.sortDir.${id}`)
		}, state.boardId)
		await page.goto(`${BASE}/index.php/apps/kanso#/board/${state.boardId}`)
		const todo = page.locator('.stack-column').nth(0)
		const done = page.locator('.stack-column').nth(1)
		const tiles = (col) => col.locator('.card-tile-wrap .card-tile')
		const titles = async (col) => (await tiles(col).locator('.card-tile__title').allTextContents()).map((s) => s.trim())
		await expect.poll(() => titles(done)).toEqual(['Done urgent', 'Done none'])

		const before = await keysOf()
		await drag(page, tiles(todo).filter({ hasText: 'Low' }), tiles(done).filter({ hasText: 'Done urgent' }))

		await expect.poll(() => titles(done)).toEqual(['Done urgent', 'Low', 'Done none'])
		await expect.poll(async () => (await keysOf()).Low.stackId).toBe(state.done)
		const after = await keysOf()
		expect(after.Low.sortKey > after['Done urgent'].sortKey).toBe(true)
		for (const title of ['Medium', 'High', 'Done none', 'Done urgent']) expect(after[title]).toEqual(before[title])

		await api.patch(`/boards/${state.boardId}`, { newCardsOnTop: true })
		await page.reload()
		await expect.poll(() => titles(done)).toEqual(['Done urgent', 'Low', 'Done none'])
		await drag(page, tiles(todo).filter({ hasText: 'Medium' }), tiles(done).filter({ hasText: 'Done none' }))
		await expect.poll(async () => (await keysOf()).Medium.stackId).toBe(state.done)
		const onTop = await keysOf()
		expect(onTop.Medium.sortKey < onTop['Done none'].sortKey).toBe(true)
		await expect.poll(() => titles(done)).toEqual(['Done urgent', 'Medium', 'Low', 'Done none'])
	})

	test('a drop inside the same column changes nothing and offers no insert line', async ({ page }) => {
		await ncLogin(page)
		await page.evaluate((id) => localStorage.setItem(`kanso.sortMode.${id}`, 'priority'), state.boardId)
		await page.goto(`${BASE}/index.php/apps/kanso#/board/${state.boardId}`)
		const done = page.locator('.stack-column').nth(1)
		const tile = (title) => done.locator('.card-tile-wrap .card-tile').filter({ hasText: title })
		await expect(tile('Done none')).toBeVisible()

		const before = await keysOf()
		const moves = []
		page.on('request', (r) => { if (r.method() === 'POST' && /\/api\/cards\/\d+\/move/.test(r.url())) moves.push(r.url()) })

		await drag(page, tile('Done none'), tile('Done urgent'), { release: false })
		await expect(page.locator('.card-tile__drop-line')).toHaveCount(0)
		await page.mouse.up()
		await page.waitForTimeout(500)

		expect(moves).toEqual([])
		expect(await keysOf()).toEqual(before)
	})
})
