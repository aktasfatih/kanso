// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import { resolveCardRoute } from './cardNavigation.js'
import { carryBoardFilterQuery } from './boardFilterQuery.js'

// Card resolution must run first: a moved card redirects to its new board, which must not inherit the old board's filter.
export function installNavigationGuards(router, getQueryClient, resolveCardNavigation) {
	router.beforeEach((to, from) => resolveCardRoute(to, from, getQueryClient(), resolveCardNavigation))
	router.beforeEach(carryBoardFilterQuery)
}
