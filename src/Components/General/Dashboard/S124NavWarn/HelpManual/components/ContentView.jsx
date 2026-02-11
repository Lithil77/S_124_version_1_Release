import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, ListGroup, Form } from 'react-bootstrap';
import { documentationData } from '../data/docs.jsx';
import { useSearch } from '../context/SearchContext.jsx';
import ReactDOMServer from 'react-dom/server';
import './ContentView.css';

const ContentView = () => {

  const { category, section, projectId: routeProjectId, projectName: routerProjectName } = useParams();
  const selectedProjectId = routeProjectId === undefined ? id : routeProjectId;
  const selectedProjectName = routerProjectName === undefined ? name : routerProjectName;

  const { searchTerm, setSearchTerm } = useSearch();
  const navigate = useNavigate();

  const highlightText = (text) => {
    if (!searchTerm || !text) return text;

    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) => {
      if (part.toLowerCase() === searchTerm.toLowerCase()) {
        return (
          <span key={index} style={{ backgroundColor: 'yellow', fontWeight: 'bold' }}>
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const extractPlainText = (content) => {
    if (React.isValidElement(content)) {
      const htmlString = ReactDOMServer.renderToStaticMarkup(content);
      const div = document.createElement('div');
      div.innerHTML = htmlString;
      return div.innerText;
    }
    return content;
  };

  const getSearchResults = () => {
    if (!searchTerm.trim()) return [];

    const results = [];
    Object.entries(documentationData).forEach(([categoryId, category]) => {
      let categoryMatches = [];
      const categoryMatch = category.title.toLowerCase().includes(searchTerm.toLowerCase());

      category.sections.forEach((section) => {
        const matchesTitle = section.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesContent = extractPlainText(section.content)
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

        if (categoryMatch || matchesTitle || matchesContent) {
          categoryMatches.push({
            category: categoryId,
            section: section.id,
            categoryTitle: category.title,
            sectionTitle: section.title,
            content: section.content,
            matchType: categoryMatch ? 'category' : matchesTitle ? 'title' : 'content',
          });
        }
      });

      if (categoryMatches.length > 0) {
        results.push({
          categoryId,
          categoryTitle: category.title,
          matches: categoryMatches,
        });
      }
    });

    return results;
  };

  const handleResultClick = (categoryId, sectionId) => {
    setSearchTerm('');
    navigate(`/helpDoc/${selectedProjectName}/${selectedProjectId}/docs/${categoryId}/${sectionId}`);
  };

  const searchResults = getSearchResults();

  if (searchTerm.trim()) {
    return (
      <div className="content-container mt-4">
        {searchResults.length === 0 ? (
          <p>No results found for "<strong>{searchTerm}</strong>"</p>
        ) : (
          <>
            <Card className="search-results-card">
              <Card.Body>
                {searchResults.map((categoryGroup, categoryIndex) => (
                  <div key={categoryIndex} className="search-category-group mb-4">
                    <h2 className="search-category-title mb-3">
                      {highlightText(categoryGroup.categoryTitle)}
                    </h2>
                    <ListGroup>
                      {categoryGroup.matches.map((result, index) => (
                        <ListGroup.Item
                          key={`${categoryIndex}-${index}`}
                          action
                          onClick={() => handleResultClick(result.category, result.section)}
                          className="search-result-item"
                        >
                          <div className="search-result-title mb-2">
                            {highlightText(result.sectionTitle)}
                          </div>
                          <div className="search-result-preview">
                            {typeof result.content === 'string' ? (
                              highlightText(result.content.substring(0, 200) + '...')
                            ) : (
                              highlightText(extractPlainText(result.content).substring(0, 200) + '...'))
                            }
                          </div>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </>
        )}
      </div>
    );
  }

  if (!category || !documentationData[category]) {
    return (
      <div className="content-container">
        <div className="content">
          <div className="search-box">
            <Form>
              <Form.Label htmlFor="help-search" className="visually-hidden">
                Search Help Topics
              </Form.Label>
            </Form>
          </div>
          {/* <div className="help-topic">How to create a navigational warning?</div>
          <div className="help-topic">How to edit a navigational warning?</div>
          <div className="help-topic">How to approve a navigational warning?</div>
          <div className="help-topic">How to reject a navigational warning?</div>
          <div className="help-topic">How to download a navigational warning?</div>
          <div className="help-topic">How to delete your account?</div> */}
        </div>
      </div>
    );
  }

  const categoryData = documentationData[category];
  const sectionData = section
    ? categoryData.sections.find((s) => s.id === section)
    : categoryData.sections[0];

  if (!sectionData) {
    return <div>Section not found</div>;
  }

  return (
    <div className="content-container">
      <div className="section-card mt-4">
        <Card.Body>
          <p>{highlightText(sectionData.content)}</p>
          {sectionData.image && (
            <img
              src={sectionData.image}
              alt={sectionData.title}
              className="img-fluid mb-3 image-border"
            />
          )}
        </Card.Body>
      </div>
    </div>
  );
};

export default ContentView;
