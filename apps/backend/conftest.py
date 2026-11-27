import pytest
from config import Settings, get_settings as load_settings
from beanie import init_beanie
from pymongo import AsyncMongoClient
from testcontainers.community.mongodb import MongoDbContainer
from app.repository.model.project import Project

@pytest.fixture
def get_settings() -> Settings:
	return load_settings()

@pytest.fixture(scope="session")
def mongo_uri():
	with MongoDbContainer("mongo:8.0") as mongo:
		yield mongo.get_connection_url()

@pytest.fixture
async def db_client(mongo_uri):
	client = AsyncMongoClient(mongo_uri)
	await init_beanie(database=client["projects_test"], document_models=[Project])
	yield client

	await client.drop_database("projects_test")
	await client.close()

@pytest.fixture
def make_sample_project():
	def _factory(
		node_id: str = "R_kgDO123456",
		name: str = "Portfolio",
		project_type: str = "personal",
		description: str = "Personal portfolio site",
		tech_stack: list[str] | None = None,
		links: list[dict[str, str]] | None = None,
		featured: bool = True,
		content: str = "# Portfolio",
	) -> dict:
		return {
			"node_id": node_id,
			"project_metadata": {
				"name": name,
				"project_type": project_type,
				"description": description,
				"tech_stack": tech_stack if tech_stack is not None else ["Python", "Astro"],
				"links": links if links is not None else [
					{
						"link_type": "github",
						"href": "https://github.com/Brian-J-Wang/portfolio",
					}
				],
				"featured": featured,
			},
			"project_content": {
				"date_updated": "2026-01-01T00:00:00Z",
				"content": content,
			},
			"created_at": "2026-01-01T00:00:00Z",
			"updated_at": "2026-01-02T00:00:00Z",
		}

	return _factory