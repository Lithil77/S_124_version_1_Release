import React, { useEffect, useState } from "react";
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import ExchangeSet from './ExchangeSet/ExchangeSet';
import DataSet from './DataSet/DataSet';
import Providers from "./Providers/Providers";
import './Dashboard.css';
import { useColor } from "../../../Contexts/ColorContext";
import UserProfile from "./Authentication/UserProfile";
import Template from "./S124NavWarn/Templates/Template";
import FeatureCatalogue from "./S124NavWarn/FeatureCatalogue/FeatureCatalogue";
import WarningTypes from "./S124NavWarn/WarningTypes/WarningTypes";
import GeneralTypes from "./S124NavWarn/GeneralTypes/GeneralTypes";
import TypesDetails from "./S124NavWarn/TypesDetails/TypesDetails";
import Categories from "./S124NavWarn/Categories/Categories";
import Relation from "./S124NavWarn/Relation/Relation";
import LocalArea from "./S124NavWarn/LocalAreas/LocalArea";
import UsersMain from "./S124NavWarn/Users/UsersMain";

function Dashboard() {

    const { projectName } = useParams();
    const { backgroundColor, textColor, borderColor } = useColor();
    const navigate = useNavigate();
    var sessionId = sessionStorage.getItem('sessionId');

    useEffect(() => {
        const style = document.createElement('style');
        style.innerHTML = `
            .nav-pills .nav-link.active, .nav-pills .show > .nav-link{
                background-color: ${borderColor};
                border-color: ${backgroundColor};
                color: ${backgroundColor};
            }
        `;
        document.head.appendChild(style);

        const handleSessionExpiration = () => {
            if (!sessionId) {
                navigate('/', { replace: true });
            }
        };

        handleSessionExpiration();

    }, [sessionId, navigate]);

    const style = document.createElement('style');
    style.innerHTML = `
            div.dt-container .dt-paging .dt-paging-button.current {
              background: ${backgroundColor};
              color: ${textColor}!important;
              border: 1px solid ${borderColor} !important;

            }
              div.dt-container .dt-paging .dt-paging-button:hover,div.dt-container .dt-paging .dt-paging-button.current:hover,
              div.dt-container .dt-paging .dt-paging-button:active{
                background: ${borderColor};
                border: 1px solid ${backgroundColor} !important;
                color: ${backgroundColor} !important;
                box-shadow: none;
            }
          `;
    document.head.appendChild(style);

    return (
        <>
            {sessionId ? (
                <Container fluid>
                    <Tab.Container id="left-tabs-example" defaultActiveKey={projectName == 'OSC' ? 'Providers' : 'Users'}>
                        <Row>
                            <Col sm={2} className="pt-3 shadow" id="dashboard_sidebar">
                                <Nav variant="pills" className="flex-column">
                                    <Nav.Item>
                                        <UserProfile />
                                    </Nav.Item>
                                    {projectName == 'OSC' ? <>
                                        <Nav.Item>
                                            <Nav.Link eventKey="Providers" className="text-dark"><i className="bi bi-person-lines-fill me-1"></i> Providers</Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item>
                                            <Nav.Link eventKey="ExchangeSet" className="text-dark"><i className="bi bi-arrow-left-right me-1"></i> Exchange set</Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item>
                                            <Nav.Link eventKey="DataSet" className="text-dark"><i className="bi bi-clipboard-data me-1"></i> Data set</Nav.Link>
                                        </Nav.Item>
                                    </> :
                                        <>
                                            <Nav.Item>
                                                <Nav.Link eventKey="Users" className="text-dark">
                                                    <i className="bi bi-person me-1"></i>Users
                                                </Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="featureCatalogue" className="text-dark">
                                                    <i className="bi bi-list-task me-1"></i>Feature Catalogue
                                                </Nav.Link>
                                            </Nav.Item>

                                            <Nav.Item>
                                                <Nav.Link eventKey="WarningTypes" className="text-dark">
                                                    <i className="bi bi-exclamation-circle me-1"></i>Warning Types
                                                </Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="GeneralTypes" className="text-dark">
                                                    <i className="bi bi-tags me-1"></i>General Types
                                                </Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="TypesDetails" className="text-dark">
                                                    <i className="bi bi-info-circle me-1"></i>Types Details
                                                </Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="Categories" className="text-dark">
                                                    <i className="bi bi-collection me-1"></i>Categories
                                                </Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="Relation" className="text-dark">
                                                    <i className="bi bi-link me-1"></i>Relation
                                                </Nav.Link>
                                            </Nav.Item>

                                            <Nav.Item>
                                                <Nav.Link eventKey="Templates" className="text-dark">
                                                    <i className="bi bi-file-earmark-code me-1"></i>Templates
                                                </Nav.Link>
                                            </Nav.Item>

                                            <Nav.Item>
                                                <Nav.Link eventKey="LocalAreas" className="text-dark">
                                                    <i className="bi bi-geo-alt me-1"></i>Local Areas
                                                </Nav.Link>
                                            </Nav.Item>
                                        </>
                                    }
                                </Nav>
                            </Col>
                            <Col sm={10} className="pt-3" id="dashboard_main_content">
                                {projectName == 'OSC' ? <>
                                    <Tab.Content>
                                        <Tab.Pane eventKey="Providers"><Providers /></Tab.Pane>
                                        <Tab.Pane eventKey="ExchangeSet"><ExchangeSet /></Tab.Pane>
                                        <Tab.Pane eventKey="DataSet"><DataSet /></Tab.Pane>
                                    </Tab.Content>
                                </> : <>
                                    <Tab.Content>
                                        <Tab.Pane eventKey="Users" className="text-center"><UsersMain/></Tab.Pane>
                                        <Tab.Pane eventKey="featureCatalogue"><FeatureCatalogue /></Tab.Pane>
                                        <Tab.Pane eventKey="WarningTypes" className="text-center"><WarningTypes /></Tab.Pane>
                                        <Tab.Pane eventKey="GeneralTypes" className="text-center"><GeneralTypes /></Tab.Pane>
                                        <Tab.Pane eventKey="TypesDetails" className="text-center"><TypesDetails /></Tab.Pane>
                                        <Tab.Pane eventKey="Categories" className="text-center"><Categories /></Tab.Pane>
                                        <Tab.Pane eventKey="Relation" className="text-center"><Relation /></Tab.Pane>
                                        <Tab.Pane eventKey="Templates"><Template /></Tab.Pane>
                                        <Tab.Pane eventKey="LocalAreas"><LocalArea/></Tab.Pane>
                                    </Tab.Content>
                                </>}
                            </Col>
                        </Row>
                    </Tab.Container>
                </Container>
            ) : null}
        </>
    );
}

export default Dashboard;
