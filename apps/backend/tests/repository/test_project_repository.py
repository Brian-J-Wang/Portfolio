import pytest
from app.schemas.projects import ProjectResponse
from app.repository.model.project import Project

@pytest.mark.anyio
async def test_project_matches_response(db_client, make_sample_project):
	project = Project(**make_sample_project())
	await project.insert()
	
	saved = await Project.find_one(Project.node_id == project.node_id)
	response = ProjectResponse.model_validate(saved)

	assert response.node_id == project.node_id
	
	