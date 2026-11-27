from unittest.mock import AsyncMock
import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.routes import github
from app.schemas.github_events import PingEvent, PushEvent
from app.services.project_service import ProjectService, get_project_service

SAMPLE_REPOSITORY = {
	"created_at": "2026-01-01T00:00:00Z",
	"updated_at": "2026-01-02T00:00:00Z",
	"node_id": "R_kgDO123456",
	"name": "portfolio",
	"full_name": "Brian-J-Wang/portfolio",
	"html_url": "https://github.com/Brian-J-Wang/portfolio",
	"description": "My portfolio project",
	"owner": {"login": "Brian-J-Wang"},
}

SAMPLE_PUSH_PAYLOAD = {
	"ref": "refs/heads/main",
	"repository": SAMPLE_REPOSITORY,
	"commits": [
		{
			"added": ["portfolio.md"],
			"modified": [],
			"timestamp": "2026-01-02T00:00:00Z",
		}
	],
}

SAMPLE_PING_PAYLOAD = {
	"repository": SAMPLE_REPOSITORY,
}


@pytest.fixture
def mock_project_service():
	service = AsyncMock(spec=ProjectService)
	return service


@pytest.fixture
def client(mock_project_service):
	app = FastAPI()
	app.include_router(github.router, prefix="/github/webhook")
	app.dependency_overrides[get_project_service] = lambda: mock_project_service

	with TestClient(app) as test_client:
		yield test_client


def test_github_webhook_push_event(client: TestClient, mock_project_service: AsyncMock):
	response = client.post(
		"/github/webhook",
		headers={"X-GitHub-Event": "push"},
		json=SAMPLE_PUSH_PAYLOAD,
	)

	assert response.status_code == 200
	mock_project_service.sync_project_from_webhook.assert_awaited_once()
	(payload,) = mock_project_service.sync_project_from_webhook.await_args.args
	assert isinstance(payload, PushEvent)
	assert payload.repository.name == "portfolio"


def test_github_webhook_ping_event(client: TestClient, mock_project_service: AsyncMock):
	response = client.post(
		"/github/webhook",
		headers={"X-GitHub-Event": "ping"},
		json=SAMPLE_PING_PAYLOAD,
	)

	assert response.status_code == 200
	mock_project_service.sync_project_from_webhook.assert_awaited_once()
	(payload,) = mock_project_service.sync_project_from_webhook.await_args.args
	assert isinstance(payload, PingEvent)
	assert payload.repository.node_id == "R_kgDO123456"


def test_github_webhook_ignores_unknown_event(client: TestClient, mock_project_service: AsyncMock):
	response = client.post(
		"/github/webhook",
		headers={"X-GitHub-Event": "issues"},
		json={"action": "opened"},
	)

	assert response.status_code == 200
	mock_project_service.sync_project_from_webhook.assert_not_awaited()


def test_github_webhook_invalid_payload_returns_500(client: TestClient, mock_project_service: AsyncMock):
	response = client.post(
		"/github/webhook",
		headers={"X-GitHub-Event": "push"},
		json={"invalid": "payload"},
	)

	assert response.status_code == 500
	mock_project_service.sync_project_from_webhook.assert_not_awaited()


def test_github_webhook_missing_event_header_returns_422(client: TestClient, mock_project_service: AsyncMock):
	response = client.post(
		"/github/webhook",
		json=SAMPLE_PING_PAYLOAD,
	)

	assert response.status_code == 422
	mock_project_service.sync_project_from_webhook.assert_not_awaited()
