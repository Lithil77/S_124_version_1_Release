import React, { useContext, useEffect, useState, useRef } from 'react'
import { OLMapContext } from '../../../../Contexts/OlMapContext';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import { Form, InputGroup, Row, Col, Table } from 'react-bootstrap';
import { CloseButton, StyledButton, StyledLoaderInner, StyledLoaderWraper, StyledPopover } from '../../../Reusable/StyledComponent';
import { useColor } from '../../../../Contexts/ColorContext';
import Popover from 'react-bootstrap/Popover';
import { useUtility } from '../../../../Contexts/UtilityContext';
import { toast } from 'react-toastify';
import { Typeahead } from 'react-bootstrap-typeahead';
import { attributeQueryByOption, getAttributeQueryValues } from '../../../../GeoServerUtils/attributeQuery';
import BottomTable from '../../../Reusable/BottomTable';
import './AttributeQuery.css';
import { S1412windLayer, S124NavWarningGroupLayer, S124NavigationalwarningsAPIs } from '../../../../appConfig';
import axios from 'axios';
import Overlay from 'ol/Overlay';

function AttributeQuery() {

    const attributeQueryOverLay = document.getElementById('attributeQueryOverLayContainer');

    const { backgroundColor, borderColor, typoColor, textColor } = useColor();

    const { olMap, getAllVisibleLayers, getTargetLayer, hightLightSelectedFeature, clearVectorSource,
        updateAttributeQueryOverLayVisible, updateS124NavWarningOverLayVisible, getMapClickFeatures } = useContext(OLMapContext);

    const { attributeQueryPanelVisible, updateAttributeQueryPanelVisible, attributeQuerySelectedLayer,
        updateAttributeQuerySelectedLayer, featureSearchResults, updateFeatureSearchResults, clearFeatureSearchResults,
        searchInputloading, updateSearchInputloading, typeaheadRef, updateSelectedAttributeQueryOption,
        selectedAttributeQueryOption, toggleComponent, updateCollapsedQueryResultPanel,
        updateAttributeQueryBottomTablePanelVisible, isAttributeQueryButtonActive,
        registerFeatureInfoClickHandler, updateMapClickFeatureInfoLayerName,
        updateMapClickFeaturesGeometry, updateFeatureInfoRecords, updateS124edit,updateIsAttributeQueryButtonActive, userRole } = useUtility();

    const [loading, setLoading] = useState();
    const [olMapLayers, SetOlMapLayers] = useState([]);
    const [targetUrl, setTargetUrl] = useState(null);
    const formSearchRef = useRef(null);
    const [headers, setHeaders] = useState([]);
    const [selectedFeatureData, setSelectedFeatureData] = useState([]);

    useEffect(() => {
        if (olMap) {
            const mapContainer = document.getElementById('map-container');
            const attributeQueryTable = document.getElementById('attributeQueryTable');

            if (mapContainer && attributeQueryTable) {
                mapContainer.appendChild(attributeQueryTable);
            }
            const searchControl = document.getElementById('search-control');
            const attributeQueryButtonList = document.getElementById('attributeQueryButtonList');

            if (searchControl && attributeQueryButtonList) {
                attributeQueryButtonList.appendChild(searchControl);
            }
        }
    }, [olMap]);

    useEffect(() => {
        if (attributeQueryPanelVisible && attributeQuerySelectedLayer === S124NavWarningGroupLayer) {
            registerFeatureInfoClickHandler('click', handleMapClick, olMap);
        }
    }, [attributeQueryPanelVisible, attributeQuerySelectedLayer]);

    const handleMapClick = async (event) => {
        const coordinates = event.coordinate;
        if (attributeQueryPanelVisible) {
            const data = await getMapClickFeatures(event, "attributeQuery");
            if (attributeQueryOverLay) {
                const attribute_Query_OverLay = new Overlay({
                    element: attributeQueryOverLay,
                    positioning: 'bottom-center',
                    offset: [0, -20],
                    autoPan: true,
                    id: "AttributeQueryOverlay"

                });
                if (data.features.length > 0) {
                    updateAttributeQueryOverLayVisible(true);
                    olMap.addOverlay(attribute_Query_OverLay);
                    attribute_Query_OverLay.setPosition(coordinates);
                    updateMapClickFeaturesGeometry(data.geometry);
                    updateFeatureInfoRecords(data.features);
                    updateMapClickFeatureInfoLayerName(data?.features[0]?.layerName);
                    updateS124edit(false);
                    if (typeaheadRef.current) {
                        typeaheadRef.current.clear();
                        updateSelectedAttributeQueryOption(null);
                    }
                }
                else {
                    updateAttributeQueryOverLayVisible(false);
                    updateS124NavWarningOverLayVisible(false);
                    olMap.removeOverlay(attribute_Query_OverLay);
                }
            }
        }
    }

    useEffect(() => {
        if (attributeQuerySelectedLayer !== '') {
            setTimeout(async () => {
                if (attributeQuerySelectedLayer === S124NavWarningGroupLayer) {
                    updateSearchInputloading(true);
                    const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.attributeQueryComboBoxList}`);
                    updateSearchInputloading(false);
                    if (apiResponse?.data) {
                        const effectiveUserRole = userRole || 'GUEST';

                        if (effectiveUserRole === 'GUEST') {
                            const approvedData = apiResponse?.data.filter(item => item.nw_status === 'APPROVED');
                            if (approvedData.length > 0) {
                                updateFeatureSearchResults(approvedData);
                            } else {
                                updateFeatureSearchResults([]);
                            }
                        } else if(userRole==='ADMINISTRATOR')
                        {
                            const adminData = apiResponse?.data.filter(item => 
                                ['APPROVED', 'REJECTED', 'DRAFTED'].includes(item.nw_status)
                            );
                            if (adminData.length > 0) {
                                updateFeatureSearchResults(adminData);
                            } else {
                                updateFeatureSearchResults([]);
                            }

                        }else if (userRole === 'EDITOR') {
                            const editorData = apiResponse.data.filter(item => item.nw_status === 'DRAFTED'||item.nw_status === 'REJECTED');
                            if (editorData.length > 0) {
                                updateFeatureSearchResults(editorData);
                            } else {
                                updateFeatureSearchResults([]);
                            }
                        }else if (userRole === 'QA') {
                            const qaData = apiResponse.data.filter(item => item.nw_status === 'APPROVED' || item.nw_status === 'DRAFTED');
                            if (qaData.length > 0) {                     
                            updateFeatureSearchResults(qaData);
                            } 
                        }else {
                            
                            const approvedData = apiResponse?.data.filter(item => item.nw_status === 'APPROVED');
                            if (approvedData.length > 0) {
                                updateFeatureSearchResults(approvedData);
                            } else {
                                updateFeatureSearchResults([]);
                            }
                        }

                    }
                    updateAttributeQueryPanelVisible(false);
                }
                else {
                    updateSearchInputloading(true);
                    setLoading(true);
                    const arributesData = await getAttributeQueryValues(targetUrl, attributeQuerySelectedLayer);
                    setLoading(false);
                    updateSearchInputloading(false);
                    if (arributesData.length > 0) {
                        updateFeatureSearchResults(arributesData);
                    }
                    updateAttributeQueryPanelVisible(false);
                }

            }, 1000);
        }
    }, [attributeQuerySelectedLayer]);

    const handleComboBoxLayerSelectionChange = (event) => {
        const selectedLayer = event.target.value;
        if (selectedLayer === "select") {
            toast.info('Please select a product.');
            updateAttributeQuerySelectedLayer('')
            clearFeatureSearchResults();
        } else {
            clear();
            const targetLayer = getTargetLayer(selectedLayer);
            if (targetLayer) {
                const selectedLayerName = targetLayer.get('title');
                updateAttributeQuerySelectedLayer(selectedLayerName);
                const wmsUrl = targetLayer.getSource().getUrl();
                if (wmsUrl !== null && wmsUrl !== undefined) {
                    setTargetUrl(wmsUrl);
                }
            } else {
                toast.info('The selected layer is not visible.');
            }
        }
    }

    const handleAttributeQuery = () => {
        setSelectedFeatureData([]);
        clearFeatureSearchResults();
        setHeaders([]);
        toggleComponent('attributeQuery', olMap)
        SetOlMapLayers(getAllVisibleLayers());
        updateCollapsedQueryResultPanel(false);
        updateAttributeQueryBottomTablePanelVisible(false);
    }

    const handlePopoverClose = () => {
        updateIsAttributeQueryButtonActive(false);
        updateFeatureSearchResults();
        updateAttributeQuerySelectedLayer('')
        updateCollapsedQueryResultPanel(false);
        updateAttributeQueryBottomTablePanelVisible(false);
        updateAttributeQueryPanelVisible(false);
      

    }

    const handleClear = () => {
        clear();
        updateCollapsedQueryResultPanel(false);
        updateAttributeQueryBottomTablePanelVisible(false);
    }

    const clear = () => {
        clearVectorSource();
        if (typeaheadRef.current) {
            typeaheadRef.current.clear();

        }
        updateSelectedAttributeQueryOption(null);
    }

    const handleSelect = async (selectedOptions) => {

        const lyrName = attributeQuerySelectedLayer;

        if (selectedOptions.length > 0) {
            const selectedOption = selectedOptions[0];
            updateSelectedAttributeQueryOption(selectedOption);
            clearVectorSource();
            setSelectedFeatureData([]);
            const data = await attributeQueryByOption(olMap, targetUrl, lyrName, selectedOption, hightLightSelectedFeature);
            if (data.length > 0 && attributeQuerySelectedLayer !== S124NavWarningGroupLayer) {
                setSelectedFeatureData(data);
                const headings = Object.keys(data[0]);
                setHeaders(headings);
                updateCollapsedQueryResultPanel(true);
                updateAttributeQueryBottomTablePanelVisible(true);
            }
        }
    }

    const style = document.createElement('style');
    style.innerHTML = `
        .custom-typeahead .rbt-menu {
          width: auto !important;
        }
      `;
    document.head.appendChild(style);

    return (
        <>
            <div id="search-control" className='ms-2 mt-2 position-absolute top-0 start-0' style={{ width: 'auto' }}>
                <Row>
                    <Col sm={2} className='pe-0'>
                        <div>
                            <OverlayTrigger trigger="click" key="bottom" placement="bottom" className="w-25 position-absolute" show={attributeQueryPanelVisible} rootClose={true} overlay={
                                <StyledPopover style={{ width: '400px', height: 'auto' }}>
                                    <Popover.Header as="h6" className='d-flex justify-content-between align-items-center pe-2'
                                        style={{ color: textColor, backgroundColor: backgroundColor, borderColor: borderColor }}>
                                        <i className="bi bi-filter me-2" style={{ fontSize: '20px' }}></i>
                                        IHO-Products
                                        <CloseButton onClick={handlePopoverClose} className='ms-auto'>
                                            <i className='bi bi-x'></i>
                                        </CloseButton>
                                    </Popover.Header>
                                    <Popover.Body className='pb-1' style={{ position: 'relative' }}>
                                        {loading && (
                                            <StyledLoaderWraper>
                                                <StyledLoaderInner />
                                            </StyledLoaderWraper>
                                        )}
                                        <select className='form-select mb-2' value={attributeQuerySelectedLayer}
                                            onChange={handleComboBoxLayerSelectionChange} style={{ color: typoColor, borderColor: borderColor }}>
                                            <option value="select">Select a Product</option>
                                            {olMapLayers && olMapLayers.map((item, index) => (
                                                <option key={index} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                    </Popover.Body>
                                </StyledPopover>
                            }>
                                <StyledButton title='Attribute query tool' id='attributeQueryToggleBtn'
                                    className={`p-1 mb-1 ${isAttributeQueryButtonActive ? 'active' : ''}`}
                                    onClick={handleAttributeQuery} style={{ width: '42px', height: '54px' }}>
                                    <i className="bi bi-list"></i>
                                </StyledButton>
                            </OverlayTrigger >
                        </div>
                    </Col>
                    <Col sm={10} className='ps-1'>
                        <div>
                            {featureSearchResults && featureSearchResults.length > 0 &&
                                <Form ref={formSearchRef} className="w-100">
                                    <InputGroup className="rounded shadow"
                                        style={{ padding: '6px', backgroundColor: backgroundColor, color: textColor, border: `1px solid ${borderColor}` }}
                                        title={attributeQuerySelectedLayer === S124NavWarningGroupLayer ? 'Data Set, Chart Number, Navwarn Id' : attributeQuerySelectedLayer !== S1412windLayer ? `Product Id, Feature Name, Chart Number, Country or Location` : 'Id'}>
                                        <Typeahead
                                            id="searchBox"
                                            labelKey="combinedLabel"
                                            onChange={handleSelect}
                                            placeholder={
                                                attributeQuerySelectedLayer === S124NavWarningGroupLayer
                                                    ? 'Data Set, Chart Number, Navwarn Id' : attributeQuerySelectedLayer !== S1412windLayer
                                                        ? 'Product Id, Feature Name, Chart Number, Country or Location'
                                                        : 'Id'
                                            }

                                            options={featureSearchResults}
                                            ref={typeaheadRef}
                                            className="custom-typeahead"
                                            style={{ backgroundColor: 'transparent', color: typoColor, borderColor: borderColor }}
                                        />

                                        <InputGroup.Text style={{ backgroundColor: backgroundColor, color: textColor, borderColor: borderColor }}>
                                            {searchInputloading === true ? (
                                                <StyledLoaderInner style={{ top: 'unset', left: 'unset', width: '25px', height: '25px', borderWidth: '5px' }} />
                                            ) : selectedAttributeQueryOption ? (
                                                <i className="bi bi-x-lg clear-icon" onClick={handleClear}></i>
                                            ) : (
                                                <i className="bi bi-search"></i>
                                            )}
                                        </InputGroup.Text>
                                    </InputGroup>
                                    {selectedAttributeQueryOption !== null ? <p style={{ color: 'red' }}>Please select the feature to view details</p> : <></>}
                                </Form>
                            }
                        </div>
                    </Col>
                </Row>
            </div>
            <div id='attributeQueryTable'>
                {selectedFeatureData.length > 0 && <BottomTable type="attributeQuery">
                    <Table responsive striped className="featureTable_attr mb-0 fixed_header" size='sm'>
                        <thead>
                            <tr>
                                {headers.map((header) => (
                                    header !== 'layername' && header !== 'time' && (
                                        <th key={header}>{header}</th>
                                    )
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                {selectedFeatureData.length > 0 && Object.entries(selectedFeatureData[0]).map(([key, value]) => (
                                    key !== 'layername' && key !== 'time' && (
                                        <td key={key}>{typeof value === 'object' ? JSON.stringify(value) : value}</td>
                                    )
                                ))}
                            </tr>
                        </tbody>
                    </Table>
                </BottomTable>}
            </div>
        </>
    )
}

export default AttributeQuery;