// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * useBoardFilters — the composable board filter bar (#3407).
 *
 * A generalization of the old label/priority filter dropdown into a composable,
 * multi-dimension bar. Purely CLIENT-SIDE over the board summary payload: every
 * card already carries `labelIds`, `assigneeIds`, `duedate`, `doneAt` and
 * `priority` (see BoardController::show), so filtering needs NO new endpoint or
 * query. This is NOT a query language — it's a fixed set of dimensions.
 *
 * Dimensions (each independent):
 *   - labels:      Set<number>  → OR within (card matches if it carries ANY)
 *   - assignees:   Set<string>  → OR within (uid), plus the sentinel '__none__'
 *                                 which matches cards with NO assignee.
 *   - priorities:  Set<number>  → OR within (0..4). 0 = "No priority".
 *   - types:       Set<string>  → OR within (built-in card type: bug/feature/
 *                                 task/chore). '' (none) is expressed by leaving
 *                                 the dimension unfiltered (#3402).
 *   - estimates:   Set<string>  → OR within (raw scale token), plus the sentinel
 *                                 '__none__' which matches cards with NO estimate.
 *                                 Tokens are board-scale-dependent, so they are not
 *                                 validated here — a stale token simply matches
 *                                 nothing.
 *   - due:         string|null  → one of 'overdue' | 'week' | 'none' | null.
 *   - done:        string|null  → 'done' | 'open' | null (tri-state).
 *   - waiting:     string|null  → 'waiting' | 'not_waiting' | null (tri-state)
 *                                 over the derived waitingOnExternal flag (#3746).
 *   - archived:    string|null  → 'include' | 'only' | null. The odd one out: an
 *                                 OPT-IN, because hiding archived cards is the
 *                                 baseline every surface applies before this
 *                                 predicate runs, not a filter value.
 *
 * Semantics: AND across dimensions, OR within a dimension — standard Linear
 * behaviour. An empty dimension imposes no constraint.
 *
 * The filter is kept as a plain serialisable object (`state`) so the SAME shape
 * drives (a) the predicate, (b) URL query-param sync (shareable links) and
 * (c) saved views persisted in NC user config. Sets are stored as reactive Sets
 * for O(1) membership + fine-grained reactivity; (de)serialisation converts to
 * sorted arrays.
 */

import { reactive, computed } from 'vue'
import { translate as t } from '@nextcloud/l10n'

/** Sentinel assignee id meaning "no assignee". */
export const UNASSIGNED = '__none__'

/** Sentinel estimate token meaning "no estimate". */
export const UNESTIMATED = '__none__'

/** Built-in card types selectable as a filter facet (#3402). */
export const FILTERABLE_TYPES = ['bug', 'feature', 'task', 'chore']

/** Due-date filter options (value + i18n label key). */
export const DUE_OPTIONS = [
	{ value: 'overdue', label: t('kanso', 'Overdue') },
	{ value: 'week', label: t('kanso', 'Due this week') },
	{ value: 'none', label: t('kanso', 'No due date') },
]

/** Done-state filter options (tri-state: null = both). */
export const DONE_OPTIONS = [
	{ value: 'open', label: t('kanso', 'Not done') },
	{ value: 'done', label: t('kanso', 'Done') },
]

/**
 * Waiting-on-client filter options (#3746, tri-state: null = both). Reads the
 * derived `waitingOnExternal` summary flag - no extra request.
 */
export const WAITING_OPTIONS = [
	{ value: 'waiting', label: t('kanso', 'Waiting on client') },
	{ value: 'not_waiting', label: t('kanso', 'Not waiting') },
]

/** Blocked filter options (single-select: null = any). Reads `card.blocked`. */
export const BLOCKED_OPTIONS = [
	{ value: 'blocked', label: t('kanso', 'Blocked') },
	{ value: 'not_blocked', label: t('kanso', 'Not blocked') },
]

/** Sentinel review value meaning "no review requested". */
export const REVIEW_NONE = 'none'

/** Review-state facet values (multi-select). `none` = card.reviewState == null. */
export const REVIEW_VALUES = ['pending', 'approved', 'changes_requested', REVIEW_NONE]

/** Checklist filter options (single-select: null = any). Reads `card.checklist`. */
export const CHECKLIST_OPTIONS = [
	{ value: 'has', label: t('kanso', 'Has checklist') },
	{ value: 'incomplete', label: t('kanso', 'Checklist incomplete') },
	{ value: 'complete', label: t('kanso', 'Checklist complete') },
	{ value: 'none', label: t('kanso', 'No checklist') },
]

/** Start-date filter options (single-select: null = any). Reads `card.startDate`. */
export const START_OPTIONS = [
	{ value: 'started', label: t('kanso', 'Started') },
	{ value: 'upcoming', label: t('kanso', 'Starts later') },
	{ value: 'none', label: t('kanso', 'No start date') },
]

/** Sub-card relationship filter options (single-select: null = any). */
export const SUBCARD_OPTIONS = [
	{ value: 'top_level', label: t('kanso', 'Top-level') },
	{ value: 'parent', label: t('kanso', 'Parent card') },
	{ value: 'child', label: t('kanso', 'Sub-card') },
]

/** Comment filter options (single-select: null = any). Reads `card.commentCount`. */
export const COMMENTS_OPTIONS = [
	{ value: 'has', label: t('kanso', 'Has comments') },
	{ value: 'none', label: t('kanso', 'No comments') },
]

/**
 * Archived filter options (single-select). Deliberately INVERTED relative to
 * every other single-select facet: there is no 'not_archived' option, because
 * excluding archived cards is the BASELINE, not a filter value.
 *
 * A surface that can show archived cards (currently Views) drops them before the
 * predicate ever runs — the same thing the board does unconditionally at
 * BoardView's `if (card.archived) continue`. `null` therefore means "the default:
 * no archived cards", and this facet only ever WIDENS that: 'include' adds them
 * back alongside the live ones, 'only' narrows to them.
 *
 * Why it matters that the baseline lives outside the predicate: if `null` had to
 * be spelled as a real value ('not_archived'), `filterIsEmpty()` would be false
 * for a fresh filter, which would silently change the server's short-circuit in
 * ViewService::findMine() and the meaning of every View saved before this
 * shipped. So an empty filter stays empty, and this dimension is a pure opt-in.
 */
export const ARCHIVED_OPTIONS = [
	{ value: 'include', label: t('kanso', 'Include archived') },
	{ value: 'only', label: t('kanso', 'Only archived') },
]

/**
 * A fresh, empty filter state. Sets for the multi-select dimensions, scalars for
 * the single-select ones.
 */
export function createFilterState() {
	return reactive({
		labels: new Set(),
		assignees: new Set(),
		priorities: new Set(),
		types: new Set(),
		estimates: new Set(),
		owners: new Set(),
		reviews: new Set(),
		due: null,
		done: null,
		waiting: null,
		blocked: null,
		checklist: null,
		startDate: null,
		subcard: null,
		comments: null,
		archived: null,
	})
}

/**
 * Serialise a filter state to a plain, sorted, JSON-friendly object. Empty
 * dimensions are omitted so the encoded form (URL / saved view) stays compact.
 * @param {object} s - a filter state
 * @return {object}
 */
export function serializeFilter(s) {
	const out = {}
	if (s.labels.size) out.labels = [...s.labels].sort((a, b) => a - b)
	if (s.assignees.size) out.assignees = [...s.assignees].sort()
	if (s.priorities.size) out.priorities = [...s.priorities].sort((a, b) => a - b)
	if (s.types.size) out.types = [...s.types].sort()
	if (s.estimates.size) out.estimates = [...s.estimates].sort()
	if (s.owners.size) out.owners = [...s.owners].sort()
	if (s.reviews.size) out.reviews = [...s.reviews].sort()
	if (s.due) out.due = s.due
	if (s.done) out.done = s.done
	if (s.waiting) out.waiting = s.waiting
	if (s.blocked) out.blocked = s.blocked
	if (s.checklist) out.checklist = s.checklist
	if (s.startDate) out.startDate = s.startDate
	if (s.subcard) out.subcard = s.subcard
	if (s.comments) out.comments = s.comments
	if (s.archived) out.archived = s.archived
	return out
}

/**
 * Apply a serialised filter object onto an existing reactive state in place
 * (clearing first). Tolerant of partial / malformed input — unknown keys are
 * ignored and bad values are dropped, so a hand-edited URL never throws.
 * @param {object} state - the reactive state to mutate
 * @param {object} obj - a serialised filter (from URL or a saved view)
 */
export function applyFilter(state, obj) {
	state.labels.clear()
	state.assignees.clear()
	state.priorities.clear()
	state.types.clear()
	state.estimates.clear()
	state.owners.clear()
	state.reviews.clear()
	state.due = null
	state.done = null
	state.waiting = null
	state.blocked = null
	state.checklist = null
	state.startDate = null
	state.subcard = null
	state.comments = null
	state.archived = null
	if (!obj || typeof obj !== 'object') return
	if (Array.isArray(obj.labels)) {
		for (const id of obj.labels) {
			const n = Number(id)
			if (Number.isFinite(n)) state.labels.add(n)
		}
	}
	if (Array.isArray(obj.assignees)) {
		for (const uid of obj.assignees) {
			if (typeof uid === 'string' && uid) state.assignees.add(uid)
		}
	}
	if (Array.isArray(obj.priorities)) {
		for (const p of obj.priorities) {
			const n = Number(p)
			if (Number.isInteger(n) && n >= 0 && n <= 4) state.priorities.add(n)
		}
	}
	if (Array.isArray(obj.types)) {
		for (const tp of obj.types) {
			if (FILTERABLE_TYPES.includes(tp)) state.types.add(tp)
		}
	}
	if (Array.isArray(obj.estimates)) {
		// Tokens are board-scale-dependent (validated against the live scale by
		// the UI, not here); accept any non-empty string, incl. the UNESTIMATED
		// sentinel. A stale token just matches nothing.
		for (const tok of obj.estimates) {
			if (typeof tok === 'string' && tok) state.estimates.add(tok)
		}
	}
	if (Array.isArray(obj.owners)) {
		for (const uid of obj.owners) {
			if (typeof uid === 'string' && uid) state.owners.add(uid)
		}
	}
	if (Array.isArray(obj.reviews)) {
		for (const rv of obj.reviews) {
			if (REVIEW_VALUES.includes(rv)) state.reviews.add(rv)
		}
	}
	if (DUE_OPTIONS.some((o) => o.value === obj.due)) state.due = obj.due
	if (DONE_OPTIONS.some((o) => o.value === obj.done)) state.done = obj.done
	if (WAITING_OPTIONS.some((o) => o.value === obj.waiting)) state.waiting = obj.waiting
	if (BLOCKED_OPTIONS.some((o) => o.value === obj.blocked)) state.blocked = obj.blocked
	if (CHECKLIST_OPTIONS.some((o) => o.value === obj.checklist)) state.checklist = obj.checklist
	if (START_OPTIONS.some((o) => o.value === obj.startDate)) state.startDate = obj.startDate
	if (SUBCARD_OPTIONS.some((o) => o.value === obj.subcard)) state.subcard = obj.subcard
	if (COMMENTS_OPTIONS.some((o) => o.value === obj.comments)) state.comments = obj.comments
	if (ARCHIVED_OPTIONS.some((o) => o.value === obj.archived)) state.archived = obj.archived
}

/** Order- and type-insensitive identity of a serialised filter, for "is this the active saved filter" checks. */
export function canonicalFilter(obj) {
	const state = createFilterState()
	applyFilter(state, obj)
	return JSON.stringify(serializeFilter(state))
}

/**
 * Encode a serialised filter object into flat URL query params (readable, not a
 * DSL): labels=1,2 · assignees=alice,bob · priorities=3,4 · due=overdue ·
 * done=open. Multi-value dimensions are comma-joined. Returns a params object
 * suitable for spreading into a route `query`. Keys absent when the dimension
 * is empty so they drop out of the URL entirely.
 * @param {object} ser - serialised filter (from serializeFilter)
 * @return {Record<string,string>}
 */
export function filterToQuery(ser) {
	const q = {}
	if (ser.labels?.length) q.fl = ser.labels.join(',')
	if (ser.assignees?.length) q.fa = ser.assignees.join(',')
	if (ser.priorities?.length) q.fp = ser.priorities.join(',')
	if (ser.types?.length) q.ft = ser.types.join(',')
	if (ser.estimates?.length) q.fe = ser.estimates.join(',')
	if (ser.owners?.length) q.fo = ser.owners.join(',')
	if (ser.reviews?.length) q.fr = ser.reviews.join(',')
	if (ser.due) q.fd = ser.due
	if (ser.done) q.fs = ser.done
	if (ser.waiting) q.fw = ser.waiting
	if (ser.blocked) q.fb = ser.blocked
	if (ser.checklist) q.fk = ser.checklist
	if (ser.startDate) q.fsd = ser.startDate
	if (ser.subcard) q.fsc = ser.subcard
	if (ser.comments) q.fcm = ser.comments
	if (ser.archived) q.far = ser.archived
	return q
}

/** Every route query key filterToQuery() can emit. */
export const FILTER_QUERY_KEYS = ['fl', 'fa', 'fp', 'ft', 'fe', 'fo', 'fr', 'fd', 'fs', 'fw', 'fb', 'fk', 'fsd', 'fsc', 'fcm', 'far']

/**
 * Decode URL query params back into a serialised filter object (inverse of
 * filterToQuery). Tolerant of missing / malformed params.
 * @param {Record<string, any>} query - route query (values may be string|string[])
 * @return {object}
 */
export function queryToFilter(query) {
	const first = (v) => (Array.isArray(v) ? v[0] : v)
	const csv = (v) => String(first(v) ?? '').split(',').map((x) => x.trim()).filter(Boolean)
	const out = {}
	if (query.fl != null) out.labels = csv(query.fl)
	if (query.fa != null) out.assignees = csv(query.fa)
	if (query.fp != null) out.priorities = csv(query.fp)
	if (query.ft != null) out.types = csv(query.ft)
	if (query.fe != null) out.estimates = csv(query.fe)
	if (query.fo != null) out.owners = csv(query.fo)
	if (query.fr != null) out.reviews = csv(query.fr)
	if (query.fd != null) out.due = String(first(query.fd))
	if (query.fs != null) out.done = String(first(query.fs))
	if (query.fw != null) out.waiting = String(first(query.fw))
	if (query.fb != null) out.blocked = String(first(query.fb))
	if (query.fk != null) out.checklist = String(first(query.fk))
	if (query.fsd != null) out.startDate = String(first(query.fsd))
	if (query.fsc != null) out.subcard = String(first(query.fsc))
	if (query.fcm != null) out.comments = String(first(query.fcm))
	if (query.far != null) out.archived = String(first(query.far))
	return out
}

/**
 * True if any dimension of the serialised filter carries a constraint.
 * @param {object} ser
 */
export function filterIsEmpty(ser) {
	return !ser.labels?.length
		&& !ser.assignees?.length
		&& !ser.priorities?.length
		&& !ser.types?.length
		&& !ser.estimates?.length
		&& !ser.owners?.length
		&& !ser.reviews?.length
		&& !ser.due
		&& !ser.done
		&& !ser.waiting
		&& !ser.blocked
		&& !ser.checklist
		&& !ser.startDate
		&& !ser.subcard
		&& !ser.comments
		&& !ser.archived
}

/**
 * Build a card → boolean predicate for a filter state. AND across dimensions,
 * OR within each. Reads only summary fields already present on the card.
 *
 * `now` is injected (defaults to Date.now()) so the "this week" window is stable
 * within one evaluation pass and unit-testable.
 * @param {object} s - reactive filter state
 * @param {number} [now]
 * @return {(card: object) => boolean}
 */
export function makePredicate(s, now = Date.now()) {
	const hasLabels = s.labels.size > 0
	const hasAssignees = s.assignees.size > 0
	const hasPriorities = s.priorities.size > 0
	const hasTypes = s.types.size > 0
	const hasEstimates = s.estimates.size > 0
	const hasOwners = s.owners.size > 0
	const hasReviews = s.reviews.size > 0
	const due = s.due
	const done = s.done
	const waiting = s.waiting
	const blocked = s.blocked
	const checklist = s.checklist
	const startDate = s.startDate
	const subcard = s.subcard
	const comments = s.comments
	const archived = s.archived

	// "This week" = now .. end of the 7th day ahead (inclusive), i.e. the next
	// seven days. Overdue = strictly before now. Both compare against duedate.
	const weekAhead = now + 7 * 24 * 60 * 60 * 1000

	return (card) => {
		// Labels (OR within): card must carry at least one selected label.
		if (hasLabels) {
			const ids = Array.isArray(card.labelIds) ? card.labelIds : []
			if (!ids.some((id) => s.labels.has(id))) return false
		}
		// Assignees (OR within): match any selected uid, or the UNASSIGNED
		// sentinel for cards with no assignee.
		if (hasAssignees) {
			const ids = Array.isArray(card.assigneeIds) ? card.assigneeIds : []
			const wantsUnassigned = s.assignees.has(UNASSIGNED)
			const matchesUid = ids.some((uid) => s.assignees.has(uid))
			const matchesNone = wantsUnassigned && ids.length === 0
			if (!matchesUid && !matchesNone) return false
		}
		// Priorities (OR within): card.priority (0..4) in the selected set.
		if (hasPriorities) {
			if (!s.priorities.has(Number(card.priority ?? 0))) return false
		}
		// Types (OR within): card's built-in type in the selected set (#3402).
		// A typeless card ('') never matches a type facet.
		if (hasTypes) {
			if (!s.types.has(card.type ?? '')) return false
		}
		// Estimates (OR within): match the card's raw token, or the UNESTIMATED
		// sentinel for cards with no estimate. An off-scale legacy token still
		// matches if explicitly selected.
		if (hasEstimates) {
			const est = card.estimate ?? ''
			const matchesToken = est !== '' && s.estimates.has(est)
			const matchesNone = est === '' && s.estimates.has(UNESTIMATED)
			if (!matchesToken && !matchesNone) return false
		}
		// Owners (OR within): the card's owner uid in the selected set. Owner is
		// always set, so there is no "none" sentinel here.
		if (hasOwners) {
			if (!s.owners.has(card.owner)) return false
		}
		// Review state (OR within): the derived review flag, or the 'none' sentinel
		// for cards with no review requested (reviewState == null).
		if (hasReviews) {
			const rv = card.reviewState ?? null
			const matches = rv == null ? s.reviews.has(REVIEW_NONE) : s.reviews.has(rv)
			if (!matches) return false
		}
		// Due (single-select): overdue / this-week / no-due-date.
		if (due) {
			const raw = card.duedate
			if (due === 'none') {
				if (raw) return false
			} else {
				if (!raw) return false
				const t = new Date(raw).getTime()
				if (Number.isNaN(t)) return false
				if (due === 'overdue' && !(t < now)) return false
				if (due === 'week' && !(t >= now && t <= weekAhead)) return false
			}
		}
		// Done state (tri-state): doneAt > 0 means done.
		if (done) {
			const isDone = Number(card.doneAt ?? 0) > 0
			if (done === 'done' && !isDone) return false
			if (done === 'open' && isDone) return false
		}
		// Waiting on client (#3746, tri-state): the derived summary flag.
		if (waiting) {
			const isWaiting = !!card.waitingOnExternal
			if (waiting === 'waiting' && !isWaiting) return false
			if (waiting === 'not_waiting' && isWaiting) return false
		}
		// Blocked (single-select): the derived summary flag.
		if (blocked) {
			const isBlocked = !!card.blocked
			if (blocked === 'blocked' && !isBlocked) return false
			if (blocked === 'not_blocked' && isBlocked) return false
		}
		// Checklist (single-select): has / incomplete / complete / none, off the
		// derived {total,done} progress.
		if (checklist) {
			const cl = card.checklist ?? { total: 0, done: 0 }
			const total = Number(cl.total ?? 0)
			const cdone = Number(cl.done ?? 0)
			if (checklist === 'has' && !(total > 0)) return false
			if (checklist === 'incomplete' && !(total > 0 && cdone < total)) return false
			if (checklist === 'complete' && !(total > 0 && cdone === total)) return false
			if (checklist === 'none' && !(total === 0)) return false
		}
		// Start date (single-select): none / started (<= now) / upcoming (> now),
		// mirroring the due-date now handling.
		if (startDate) {
			const raw = card.startDate
			if (startDate === 'none') {
				if (raw) return false
			} else {
				if (!raw) return false
				const t = new Date(raw).getTime()
				if (Number.isNaN(t)) return false
				if (startDate === 'started' && !(t <= now)) return false
				if (startDate === 'upcoming' && !(t > now)) return false
			}
		}
		// Sub-card relationship (single-select): top-level / parent / child, off
		// parentCardId + the derived childProgress.
		if (subcard) {
			const parentId = card.parentCardId ?? null
			const childTotal = Number(card.childProgress?.total ?? 0)
			if (subcard === 'top_level' && parentId != null) return false
			if (subcard === 'parent' && !(childTotal > 0)) return false
			if (subcard === 'child' && parentId == null) return false
		}
		// Comments (single-select): has / none, off the derived count.
		if (comments) {
			const n = Number(card.commentCount ?? 0)
			if (comments === 'has' && !(n > 0)) return false
			if (comments === 'none' && !(n === 0)) return false
		}
		// Archived (single-select opt-in): only 'only' constrains here.
		// 'include' WIDENS, and widening is the caller's job — the baseline
		// "no archived cards" exclusion lives OUTSIDE this predicate (see
		// ARCHIVED_OPTIONS), so an unset dimension must leave every row alone.
		if (archived === 'only' && !card.archived) return false
		return true
	}
}

/**
 * Convenience: a computed count of active filter constraints for a badge.
 * @param {object} s - reactive filter state
 */
export function useFilterCount(s) {
	return computed(() =>
		s.labels.size
		+ s.assignees.size
		+ s.priorities.size
		+ s.types.size
		+ s.estimates.size
		+ s.owners.size
		+ s.reviews.size
		+ (s.due ? 1 : 0)
		+ (s.done ? 1 : 0)
		+ (s.waiting ? 1 : 0)
		+ (s.blocked ? 1 : 0)
		+ (s.checklist ? 1 : 0)
		+ (s.startDate ? 1 : 0)
		+ (s.subcard ? 1 : 0)
		+ (s.comments ? 1 : 0)
		+ (s.archived ? 1 : 0),
	)
}
