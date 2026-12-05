from datetime import datetime
from app.schemas.github_project import ProjectContent
from app.schemas.github_project import ProjectMetadata
from pydantic import BaseModel, ConfigDict

class ProjectResponse(BaseModel):
	model_config = ConfigDict(from_attributes=True)

	node_id: str
	project_metadata: ProjectMetadata
	project_content: ProjectContent
	created_at: datetime
	updated_at: datetime
