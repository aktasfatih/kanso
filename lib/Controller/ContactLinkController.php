<?php

declare(strict_types=1);

// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

namespace OCA\Kanso\Controller;

use OCA\Kanso\Service\ContactService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\RedirectResponse;
use OCP\IRequest;
use OCP\IURLGenerator;

/**
 * Opens a linked contact in the Contacts app. The address book is resolved at
 * click time because its URI differs per user, so it cannot be stored on the link.
 */
class ContactLinkController extends Controller {
	public function __construct(
		string $appName,
		IRequest $request,
		private ?string $userId,
		private ContactService $contactService,
		private IURLGenerator $urlGenerator,
	) {
		parent::__construct($appName, $request);
	}

	#[NoAdminRequired]
	#[NoCSRFRequired]
	public function open(string $uid = ''): RedirectResponse {
		if ($this->userId === null || !$this->contactService->isAvailable($this->userId)) {
			return new RedirectResponse($this->urlGenerator->linkToRouteAbsolute('kanso.page.index'));
		}

		$addressBookUri = $this->contactService->findAddressBookUri($this->userId, $uid);
		$key = $addressBookUri === null ? null : base64_encode($uid . '~' . $addressBookUri);
		// The Contacts app takes the key as a single path segment.
		if ($key === null || str_contains($key, '/')) {
			return new RedirectResponse($this->urlGenerator->linkToRouteAbsolute('contacts.page.index'));
		}

		return new RedirectResponse($this->urlGenerator->linkToRouteAbsolute('contacts.contacts.direct', ['contact' => $key]));
	}
}
