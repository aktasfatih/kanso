<?php

declare(strict_types=1);

// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

namespace OCA\Kanso\Tests\Unit\Controller;

use OCA\Kanso\Controller\ContactLinkController;
use OCA\Kanso\Service\ContactService;
use OCP\IRequest;
use OCP\IURLGenerator;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class ContactLinkControllerTest extends TestCase {
	private ContactService&MockObject $contactService;
	private IURLGenerator&MockObject $urlGenerator;

	protected function setUp(): void {
		parent::setUp();
		$this->contactService = $this->createMock(ContactService::class);
		$this->urlGenerator = $this->createMock(IURLGenerator::class);
		$this->urlGenerator->method('linkToRouteAbsolute')->willReturnCallback(
			static fn (string $route, array $params = []): string => $route . ($params === [] ? '' : '?' . http_build_query($params)),
		);
	}

	private function controller(?string $userId = 'alice'): ContactLinkController {
		return new ContactLinkController('kanso', $this->createMock(IRequest::class), $userId, $this->contactService, $this->urlGenerator);
	}

	public function testRedirectsToContactInUsersOwnAddressBook(): void {
		$this->contactService->method('isAvailable')->with('alice')->willReturn(true);
		$this->contactService->method('findAddressBookUri')->with('alice', 'urn:uuid:abc')->willReturn('contacts');

		$response = $this->controller()->open('urn:uuid:abc');

		self::assertSame(
			'contacts.contacts.direct?' . http_build_query(['contact' => base64_encode('urn:uuid:abc~contacts')]),
			$response->getRedirectURL(),
		);
	}

	public function testRedirectsToContactsAppWhenContactNotInAnyAddressBook(): void {
		$this->contactService->method('isAvailable')->willReturn(true);
		$this->contactService->method('findAddressBookUri')->willReturn(null);

		self::assertSame('contacts.page.index', $this->controller()->open('urn:uuid:gone')->getRedirectURL());
	}

	public function testRedirectsToContactsAppWhenKeyWouldContainSlash(): void {
		$this->contactService->method('isAvailable')->willReturn(true);
		$this->contactService->method('findAddressBookUri')->willReturn('contacts');
		self::assertStringContainsString('/', base64_encode('???~contacts'));

		self::assertSame('contacts.page.index', $this->controller()->open('???')->getRedirectURL());
	}

	public function testRedirectsToKansoWhenContactsAppUnavailable(): void {
		$this->contactService->method('isAvailable')->willReturn(false);
		$this->contactService->expects(self::never())->method('findAddressBookUri');

		self::assertSame('kanso.page.index', $this->controller()->open('urn:uuid:abc')->getRedirectURL());
	}
}
