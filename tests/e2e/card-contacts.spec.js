// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { test, expect, api, ncLogin, BASE, API, currentAuth, me } from './helpers.js'

// Current user's default address book. Computed at call time (not a module-level
// const) so it follows the per-worker `me` rebind rather than snapshotting 'admin'.
const davBase = () => BASE + `/remote.php/dav/addressbooks/users/${me}/contacts`
const HEADERS = {
	'OCS-APIREQUEST': 'true',
	'Content-Type': 'application/json',
}

// A stable UID we control, so the picker + link resolve deterministically.
const CONTACT_UID = 'kanso-e2e-contact-1'
const CONTACT_FN = 'Casey Contact E2E'

// Kept local: this DELETE tolerates a 404 (clean-up of a possibly-absent board),
// which the shared api.delete does not.
async function apiDelete(path) {
	const r = await fetch(API + path, {
		method: 'DELETE',
		headers: { ...HEADERS, Authorization: currentAuth },
	})
	if (!r.ok && r.status !== 404) throw new Error(`DELETE ${path} → ${r.status}`)
}

async function putVCard() {
	const vcard = [
		'BEGIN:VCARD',
		'VERSION:3.0',
		`UID:${CONTACT_UID}`,
		`FN:${CONTACT_FN}`,
		'EMAIL:casey.e2e@example.com',
		'END:VCARD',
	].join('\r\n')
	const r = await fetch(`${davBase()}/${CONTACT_UID}.vcf`, {
		method: 'PUT',
		headers: { Authorization: currentAuth, 'Content-Type': 'text/vcard' },
		body: vcard,
	})
	if (!r.ok) throw new Error(`PUT vcard → ${r.status}`)
}

async function deleteVCard() {
	await fetch(`${davBase()}/${CONTACT_UID}.vcf`, {
		method: 'DELETE',
		headers: { Authorization: currentAuth },
	}).catch(() => {})
}

test.describe('Card contacts (#3530)', () => {
	const state = { boardId: 0, cardId: 0 }

	test.beforeAll(async () => {
		await putVCard()

		const boards = await api.get('/boards')
		for (const b of boards) {
			if (b.title === 'Contacts Test Board') {
				await apiDelete(`/boards/${b.id}`)
			}
		}
		const board = await api.post('/boards', { title: 'Contacts Test Board' })
		state.boardId = board.id
		const stack = await api.post('/stacks', { boardId: board.id, title: 'S1' })
		const card = await api.post('/cards', { stackId: stack.id, title: 'Contact Card' })
		state.cardId = card.id
	})

	test.afterAll(async () => {
		if (state.boardId) await apiDelete(`/boards/${state.boardId}`)
		await deleteVCard()
	})

	test('link a contact from the card modal: chip renders and persists', async ({ page }) => {
		const cardUrl = `${BASE}/index.php/apps/kanso#/board/${state.boardId}/card/${state.cardId}`

		await ncLogin(page)
		await page.goto(cardUrl)
		await page.waitForSelector('.card-modal', { timeout: 15_000 })

		// The picker only appears when the Contacts app is available (feature-detected).
		const linkBtn = page.locator('.card-modal__attr button', { hasText: /link contact/i })
		await expect(linkBtn).toBeVisible()
		await linkBtn.click()

		// Search the address book for our seeded contact.
		await page.locator('.card-modal__contact-search').fill('Casey')
		const option = page.locator('.card-modal__assign-option', { hasText: CONTACT_FN })
		await expect(option).toBeVisible()
		await option.click()

		// The chip appears in the attribute bar, no error.
		await expect(
			page.locator('.card-modal__assignee-pill', { hasText: CONTACT_FN }),
		).toBeVisible()
		await expect(page.locator('.card-modal__save-error')).toHaveCount(0)

		// The server persisted the link (denormalized display-name snapshot).
		const cardPayload = await api.get(`/cards/${state.cardId}`)
		const linked = (cardPayload.contacts || []).find((c) => c.contactUri === CONTACT_UID)
		expect(linked).toBeTruthy()
		expect(linked.displayName).toBe(CONTACT_FN)

		// And it survives a reload (persisted, not just optimistic UI).
		await page.reload()
		await page.waitForSelector('.card-modal', { timeout: 15_000 })
		await expect(
			page.locator('.card-modal__assignee-pill', { hasText: CONTACT_FN }),
		).toBeVisible()
	})

	test('clicking a linked contact opens it in the Contacts app', async ({ page }) => {
		await api.post(`/cards/${state.cardId}/contacts`, { contactUri: CONTACT_UID, displayName: CONTACT_FN })

		await ncLogin(page)
		await page.goto(`${BASE}/index.php/apps/kanso#/board/${state.boardId}/card/${state.cardId}`)
		await page.waitForSelector('.card-modal', { timeout: 15_000 })

		const link = page.locator('[data-contact-open]', { hasText: CONTACT_FN })
		await expect(link).toBeVisible()
		await expect(link).toHaveAttribute('target', '_blank')

		const href = await link.getAttribute('href')
		const res = await page.request.get(new URL(href, BASE).toString(), { maxRedirects: 0 })
		expect(res.status()).toBe(303)
		const contactKey = Buffer.from(`${CONTACT_UID}~contacts`).toString('base64')
		expect(res.headers().location).toContain(`/apps/contacts/direct/contact/${encodeURIComponent(contactKey)}`)

		const [contactsPage] = await Promise.all([page.context().waitForEvent('page'), link.click()])
		await contactsPage.waitForURL(/\/apps\/contacts\//, { timeout: 15_000 })
		await expect(contactsPage.getByText(CONTACT_FN).first()).toBeVisible({ timeout: 15_000 })
	})
})
