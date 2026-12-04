<?php

declare(strict_types=1);

// SPDX-FileCopyrightText: 2026 Fatih AKTAS <akfatih2@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

namespace OCA\Kanso\Tests\Unit\Controller;

use OCA\Kanso\Controller\SavedFilterController;
use OCP\AppFramework\Http;
use OCP\IConfig;
use OCP\IRequest;
use OCP\IUser;
use OCP\IUserSession;
use PHPUnit\Framework\TestCase;

class SavedFilterControllerTest extends TestCase {
	/** @var array<string, string> */
	private array $stored = [];

	private function controller(?string $uid = 'alice'): SavedFilterController {
		$session = $this->createMock(IUserSession::class);
		if ($uid === null) {
			$session->method('getUser')->willReturn(null);
		} else {
			$user = $this->createMock(IUser::class);
			$user->method('getUID')->willReturn($uid);
			$session->method('getUser')->willReturn($user);
		}
		$config = $this->createMock(IConfig::class);
		$config->method('getUserValue')->willReturnCallback(
			fn (string $u, string $app, string $key, $default = '') => $this->stored["$u/$key"] ?? $default,
		);
		$config->method('setUserValue')->willReturnCallback(
			function (string $u, string $app, string $key, $value): void {
				$this->stored["$u/$key"] = (string)$value;
			},
		);
		return new SavedFilterController('kanso', $this->createMock(IRequest::class), $session, $config);
	}

	public function testAllReturnsEveryBoardsFiltersKeyedByBoardId(): void {
		$controller = $this->controller();
		$controller->create(3, 'Mine', ['assignees' => ['alice']]);
		$controller->create(3, 'Overdue', ['due' => 'overdue']);
		$controller->create(12, 'Bugs', ['types' => ['bug']]);

		$response = $controller->all();

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame(
			'{"filters":{"3":[{"name":"Mine","filter":{"assignees":["alice"]}},{"name":"Overdue","filter":{"due":"overdue"}}],"12":[{"name":"Bugs","filter":{"types":["bug"]}}]}}',
			json_encode($response->getData()),
		);
	}

	public function testAllEncodesAnEmptyStoreAsAnObject(): void {
		$this->assertSame('{"filters":{}}', json_encode($this->controller()->all()->getData()));
	}

	public function testAllIsScopedToTheCurrentUser(): void {
		$this->controller('bob')->create(3, 'Bobs', ['done' => 'open']);

		$this->assertSame('{"filters":{}}', json_encode($this->controller('alice')->all()->getData()));
	}

	public function testAllWithoutASessionIsDenied(): void {
		$this->assertSame(Http::STATUS_FORBIDDEN, $this->controller(null)->all()->getStatus());
	}
}
