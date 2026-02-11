import React, { useEffect } from 'react';
import { Nav } from 'react-bootstrap';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { documentationData } from '../data/docs.jsx';
import { useSearch } from '../context/SearchContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { searchTerm } = useSearch();

  const { projectId: routeProjectId, projectName: routerProjectName } = useParams();
  const selectedProjectId = routeProjectId === undefined ? id : routeProjectId;
  const selectedProjectName = routerProjectName === undefined ? name : routerProjectName;

  useEffect(() => {
    const firstCategoryId = Object.keys(documentationData)[0];
    const firstSection = documentationData[firstCategoryId].sections[0];
    if (firstCategoryId && firstSection) {
      navigate(`/helpDoc/${selectedProjectName}/${selectedProjectId}/docs/${firstCategoryId}/${firstSection.id}`);
    }
  }, []);

  const handleCategoryClick = (categoryId) => {
    navigate(`/helpDoc/${selectedProjectName}/${selectedProjectId}/docs/${categoryId}`);
  };

  const handleSectionClick = (categoryId, sectionId) => {
    navigate(`/helpDoc/${selectedProjectName}/${selectedProjectId}/docs/${categoryId}/${sectionId}`);
  };

  const highlightText = (text) => {
    if (!searchTerm || !text) return text;

    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: 'yellow', fontWeight: 'bold' }}>{part}</span>
      ) : (
        part
      )
    );
  };

  return (
    <Nav className="flex-column sidebar">
      {Object.entries(documentationData).map(([categoryId, category]) => (
        <Nav.Item key={categoryId}>
          <span
            className='title_h'
            onClick={() => handleCategoryClick(categoryId)}
            active={location.pathname.includes(categoryId)}
          >
            {highlightText(category.title)}
          </span>
          <Nav className="flex-column ms-3">
            {category.sections.map((section) => (
              <Nav.Link
                key={section.id}
                onClick={() => handleSectionClick(categoryId, section.id)}
                active={location.pathname.includes(section.id)}
                className="section-link"
              >
                {highlightText(section.title)}
              </Nav.Link>
            ))}
          </Nav>
        </Nav.Item>
      ))}
    </Nav>
  );
};

export default Sidebar;
