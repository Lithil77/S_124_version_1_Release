import React, { useState, useEffect, useContext } from 'react';
import { useColor } from '../../../../Contexts/ColorContext';
import { useUtility } from '../../../../Contexts/UtilityContext';
import { OLMapContext } from '../../../../Contexts/OlMapContext';
import { StyledMapControlButton } from '../../../Reusable/StyledComponent';
import { Card, Stack, Tabs, Tab, Form, Row, Col } from 'react-bootstrap';
import { CloseButton } from '../../../Reusable/StyledComponent';
import './S124NavigationalWarnings.css';
import ListofAllActiveNavWarns from './ListofAllActiveNavWarns';
import S124NavWarningsIcon from './Icons/S124NavWarningsIcon';
import { toast } from 'react-toastify';
import Overlay from 'ol/Overlay';
import CustomConfirmModel from '../../../Reusable/CustomConfirmModel';
import S124NavWarnForm from './S124NavWarnFormV2/S124NavWarnForm';
import { S124NavWarnFormInitialData } from './Utils';
import AdvancedForm from './AdvancedForm';

function S124NavigationalWarnings() {

    const [title] = useState('S124NavigationalWarnings');

    const s124NavWarningOverLayContainer = document.getElementById('S124NavWarningOverLayContainer');

    const { backgroundColor, textColor, borderColor, fontFamily, cardbodyColor } = useColor();

    const { olMap, getMapClickFeatures, updateAttributeQueryOverLayVisible, updateS124NavWarningOverLayVisible, clearVectorSource } = useContext(OLMapContext);

    const { activeKey, updates124activekey, toggleComponent, s124edit, updateS124edit,
        isS124NavWarnButtonActive, s124NavWarningsSideBarPanel, registerFeatureInfoClickHandler,
        updateMapClickFeatureInfoLayerName, updateMapClickFeaturesGeometry, updateFeatureInfoRecords,
        updateSelectedOption, updateS124listvalue, updateSelectedNavigationWarningType,
        updateSelectedMessageType, updateClearWarningsFilter, updateProductFilteredNavWarnings,
        updateS124NavWarnSearchFilterNoResultFound, updateS124V2activeKey,
        updateS124NavWarnSearchFilterTitle, updateSelectedFormOption, selectedFormOption,
        updateS124SimpleFormCancelFlag, userRole } = useUtility();

    const [session, setSession] = useState(null);
    const [resetFormData, setResetFormData] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [s124formData, setFormData] = useState(S124NavWarnFormInitialData);

   
    useEffect(() => {
        if (olMap) {
            var s124NavWarningsButtonList = document.getElementById('s124NavWarningsButtonList');
            const s124NavigationalWarningContainer = document.getElementById('s124NavigationalWarningContainer');
            if (s124NavWarningsButtonList && s124NavigationalWarningContainer != null) {
                if (!s124NavWarningsButtonList.contains(s124NavigationalWarningContainer)) {
                    s124NavWarningsButtonList.append(s124NavigationalWarningContainer);
                }
            }
            var s124NavWarningsInfoSidebar = document.getElementById('s124NavWarningsInfoSidebar');
            const s124NavigationalWarningSidebarConatiner = document.getElementById('s124NavigationalWarningSidebarConatiner');
            if (s124NavWarningsInfoSidebar != null && s124NavigationalWarningSidebarConatiner != null) {
                s124NavWarningsInfoSidebar.append(s124NavigationalWarningSidebarConatiner);
            }
        }
    }, [olMap]);

    const [currentStep, setCurrentStep] = useState(1);

    useEffect(() => {
        updates124activekey(activeKey);
        //setCurrentStep(1);
    }, [activeKey, updates124activekey]);

    useEffect(() => {
        const sessionValue = sessionStorage.getItem('username');
        setSession(sessionValue);
        if (userRole === "ADMINISTRATOR" && userRole === "EDITOR") {
            updates124activekey('createNavWarn');
        } else if(userRole === "QA" && userRole === "GUEST"){
            updates124activekey('listAllActiveWarns');
        }
    }, [session]);

    useEffect(() => {
        if (s124NavWarningsSideBarPanel) {
            registerFeatureInfoClickHandler('click', handleMapClick, olMap);
        }
    }, [s124NavWarningsSideBarPanel])

    const handleMapClick = async (event) => {
        const coordinates = event.coordinate;
        if (s124NavWarningsSideBarPanel) {
            const data = await getMapClickFeatures(event, "S124NavWarning");
            if (s124NavWarningOverLayContainer) {
                const S124Nav_Waring_Overlay = new Overlay({
                    element: s124NavWarningOverLayContainer,
                    positioning: 'bottom-center',
                    offset: [0, -20],
                    autoPan: true,
                    id: "S124NavWarOverLay"
                });
                if (data.features.length > 0) {
                    updateS124NavWarningOverLayVisible(true);
                    olMap.addOverlay(S124Nav_Waring_Overlay);
                    S124Nav_Waring_Overlay.setPosition(coordinates);
                    updateMapClickFeaturesGeometry(data.geometry);
                    updateFeatureInfoRecords(data.features);
                    updateMapClickFeatureInfoLayerName(data?.features[0]?.layerName);
                    updateS124edit(false);
                    updateS124SimpleFormCancelFlag(true);
                } else {
                    updateAttributeQueryOverLayVisible(false);
                    updateS124NavWarningOverLayVisible(false);
                    olMap.removeOverlay(S124Nav_Waring_Overlay);
                }
            }
        }
    }

    const handleS124NavWarning = () => {
        toggleComponent(title, olMap);
        updateS124NavWarnSearchFilterNoResultFound('');
        updateS124NavWarnSearchFilterTitle('')
        updateProductFilteredNavWarnings([]);
        updateClearWarningsFilter(false);
        updateS124V2activeKey('0');
        updateSelectedOption('All in-force warnings');
        updateSelectedNavigationWarningType('');
        updateSelectedMessageType('');
        //clearVectorSource();

        if (!session) {
            updates124activekey('listAllActiveWarns');
        }
    }

    const handleCloseSideBar = () => {
        updateS124edit(false);
        updateSelectedFormOption(false);
        setFormData({});
        updateAttributeQueryOverLayVisible(false);
        updateS124NavWarningOverLayVisible(false);
        toggleComponent("default", olMap);
    };

    const handleSelect = (key) => {
        if (key === 'createNavWarn' && !session) {
            toast.info("Please do login while creating S-124 Navigational Warning");
        } else {
            updates124activekey(key);
            updateProductFilteredNavWarnings([]);
            updateClearWarningsFilter(false);
            updateS124V2activeKey('0');
            setFormData({});
        }
    };

    const CreateNavWarn = () => {
        //updateS124listvalue('');
        return (
            <>
                {s124edit ? <i className="bi bi-pencil" title='Edit Warning List'></i> :
                    <i className="bi bi-plus-lg" title='Create S-124 Warnings'></i>}
            </>
        );
    };

    const ActiveWarnList = () => {
        return (
            <i className="bi bi-list-columns-reverse" title='Active Warning List'></i>
        );
    }

    const handleEditCancel = () => {
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
    }


    const resetDefaultCreateForm = () => {
        updateS124edit(false);
        setResetFormData(S124NavWarnFormInitialData);
        updateAttributeQueryOverLayVisible(false);
        updateS124NavWarningOverLayVisible(false);
        clearVectorSource();
        updateS124SimpleFormCancelFlag(true);
    }

    const handleChange = () => {
        updateSelectedFormOption(selectedFormOption => !selectedFormOption);
        clearVectorSource();
    };

    useEffect(() => {
        if (selectedFormOption) {
            updateSelectedFormOption(selectedFormOption);
        }
    }, [selectedFormOption])

    return (
        <>
            <div id='s124NavigationalWarningContainer' style={{ position: "relative" }}>
                <StyledMapControlButton title={title} id={title}
                    className={`p-1 mb-1 text-center ${isS124NavWarnButtonActive ? 'active' : ''}`}
                    onClick={handleS124NavWarning}
                >
                    <S124NavWarningsIcon />
                </StyledMapControlButton>
            </div>
            <div id='s124NavigationalWarningSidebarConatiner'>
                <Card className='layersList rounded-0' style={{ fontFamily: fontFamily, borderColor: borderColor, backgroundColor: cardbodyColor }}>
                    <Card.Header className="pe-1 rounded-0" style={{ backgroundColor: backgroundColor, color: textColor }}>
                        <Stack direction='horizontal'>
                            <div className='mb-0 d-flex'>
                                <i className="me-2"> <S124NavWarningsIcon /></i>
                                S124 Navigational Warnings
                            </div>
                            <CloseButton onClick={handleCloseSideBar} id='popup-closer' className='ms-auto'>
                                <i className='bi bi-x'></i>
                            </CloseButton>
                        </Stack>
                    </Card.Header>
                    <Card.Body label="Layer switcher" className='p-0'
                        style={{ position: 'relative', height: 'auto', minHeight: '100px', overflow: 'hidden' }}>
                        <Tabs
                            activeKey={activeKey}
                            onSelect={handleSelect}
                            id="uncontrolled-tab-example"
                            className="p-2 pb-0"
                        >
                           {(userRole !== 'GUEST' && userRole !== 'QA' && (userRole === 'ADMINISTRATOR' || userRole === 'EDITOR')) ? (
                            <Tab eventKey="createNavWarn" className="p-2" title={<CreateNavWarn />}>
                                <Form>
                                    <Row>
                                        <Col md={12}>
                                            <Form.Check
                                                type="switch"
                                                id="custom-switch"
                                                label={selectedFormOption ? "Advance" : "Simple"}
                                                checked={selectedFormOption}
                                                onChange={handleChange}
                                            />
                                        </Col>
                                    </Row>
                                </Form>
                                {selectedFormOption == false ?
                                    <S124NavWarnForm onResetFormData={setResetFormData} onEditCancel={handleEditCancel} onGeometryDisbledClick={handleMapClick} s124formData={s124formData}></S124NavWarnForm> :
                                    <AdvancedForm onResetFormData={setResetFormData} onEditCancel={handleEditCancel} currentStep={currentStep} setCurrentStep={setCurrentStep} onGeometryDisbledClick={handleMapClick} s124formData={s124formData} />
                                }
                            </Tab>
                          ) : null}
                            <Tab eventKey="listAllActiveWarns" className="p-2" title={<ActiveWarnList />}>
                                <ListofAllActiveNavWarns />
                            </Tab>
                        </Tabs>
                    </Card.Body>
                </Card>
            </div>
            <CustomConfirmModel
                show={showModal} title="S-124 Navigational Warning"
                content={'Are you sure you want to cancel S-124 Navigational Warning Edit?'}
                onHide={handleCloseModal} onSaveChanges={() => resetDefaultCreateForm()} />
        </>
    )
}

export default S124NavigationalWarnings;