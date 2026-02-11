import React from 'react';
import { useSearch } from '../context/SearchContext';
import Home_icon from '../images/home_1.png';
import Map_icon from '../images/map.png';
import { useNavigate, useParams } from 'react-router-dom';
import "./ContentView.css";
import { documentationData } from '../data/docs';
const SearchBox = () => {

  const { projectId: routeProjectId, projectName: routerProjectName } = useParams();
  const selectedProjectId = routeProjectId === undefined ? id : routeProjectId;
  const selectedProjectName = routerProjectName === undefined ? name : routerProjectName;

  const navigate = useNavigate();
  const { searchTerm, setSearchTerm } = useSearch();

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  return (
    <div className="search-container">
      <div className="navbar">
        <div className="container-fluid nopadding">
          <h3>S-124 Navigational Warnings Help</h3>
          <div>
            <input
              type="search" className='dynamic_formcontrol me-3'
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <a href="/" className="text-dark me-3" title="Map">
              <img
                src={Map_icon}
                alt="Map Icon"
                className="img-fluid home_icon_width"
                onClick={() => navigate('/')}
              />
            </a>

            <a href="#" className="text-dark me-3" title="Home">
              <img src={Home_icon} alt="Home Icon" className="img-fluid home_icon_width"
                onClick={() => {
                  const firstCategoryId = Object.keys(documentationData)[0];
                  const firstSection = documentationData[firstCategoryId].sections[0];
                  if (firstCategoryId && firstSection) {
                    navigate(`/helpDoc/${selectedProjectName}/${selectedProjectId}/docs/${firstCategoryId}/${firstSection.id}`);
                  }
                }} />
            </a>
          </div>
        </div>
      </div>
      <hr />
    </div>
  );
};

export default SearchBox;