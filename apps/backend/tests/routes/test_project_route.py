from app.repository.model.project import Project
from fastapi.testclient import TestClient
from fastapi import FastAPI
from unittest.mock import AsyncMock
import pytest
from app.routes import projects
from app.repository.project_repository import ProjectRepository, get_project_repository

@pytest.fixture
def mock_project_repository(make_sample_project):
	mock_repo = AsyncMock(spec=ProjectRepository)
	mock_repo.get_projects.return_value = [
		make_sample_project(node_id="R_kgDO123456"),
		make_sample_project(node_id="R_kgDO789012")
	]
	return mock_repo

@pytest.fixture
def client(mock_project_repository):
	app = FastAPI()
	app.include_router(projects.router, prefix="/projects")
	app.dependency_overrides[get_project_repository] = lambda: mock_project_repository

	with TestClient(app) as test_client:
		yield test_client

def test_get_projects_with_default_params(client, mock_project_repository):
	response = client.get("/projects")
	
	assert response.status_code == 200
	mock_project_repository.get_projects.assert_awaited_once_with("all", 5, None)
	data = response.json()
	assert len(data) == 2
	assert data[0]["node_id"] == "R_kgDO123456"
