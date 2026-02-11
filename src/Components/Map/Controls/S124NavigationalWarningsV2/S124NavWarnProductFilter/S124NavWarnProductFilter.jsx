import React, { useEffect, useState, useImperativeHandle, forwardRef, useContext } from 'react';
import { StyledLoaderInner, StyledLoaderWraper } from '../../../../Reusable/StyledComponent';
import { FloatingLabel, Form, Accordion, Row, Col, Button } from 'react-bootstrap';
import "./S124NavWarnProductFilter.css";
import CustomComboBox from './SearchComboBox';
import axios from 'axios';
import { S124NavigationalwarningsAPIs, S124NavWarningGroupLayer } from '../../../../../appConfig.js'
import { useUtility } from '../../../../../Contexts/UtilityContext.jsx';
import { toast } from 'react-toastify';
import { OLMapContext } from '../../../../../Contexts/OlMapContext.jsx';


const S124NavWarnProductFilter = forwardRef((props, ref) => {

    const { updateProductFilteredNavWarnings, updateS124NavWarnSearchFilterTitle,
        updateS124NavWarnSearchFilterNoResultFound, updateClearWarningsFilter,
        updateSelectedNavigationWarningType, selectedNavigationWarningType,
        updateSelectedMessageType, selectedMessageType, selectedOption,
        updateSelectedOption, updateS124V2activeKey, s124V2activeKey,
        s124WarningTypes, s124MessageTypes, s124warningNumbers, s124Years,
        getWarnings, getWarningNumbers, getYears, getMessageTypes, s124FilterIsLoading,
        selectedS124FilterOption,userRole } = useUtility();

    const { olMap } = useContext(OLMapContext);

    const warningOptions = [
        'All in-force warnings',
        'In-force warning by date range',
        'By Warning Number',
        'By Warning Number Range',
        'All warnings by specific year',
        'Cancelled warnings by specific year'
    ];

    const [selectedCancelWarningByYear, setSelectedCancelWarningByYear] = useState('');
    const [selectedAllWarningByYear, setSelectedAllWarningByYear] = useState('');
    const [selectedWarningNumber, setSelectedWarningNumber] = useState('');
    const [selectedWarningYear, setSelectedWarningYear] = useState('');

    const [selectedStartWarningNumberRange, setSelectedStartWarningNumberRange] = useState('');
    const [selectedStartWarningYear, setSelectedStartWarningYear] = useState('');

    const [selectedEndWarningNumberRange, setSelectedEndWarningNumberRange] = useState('');
    const [selectedEndWarningYear, setSelectedEndWarningYear] = useState('');

    const currentDate = new Date();
    const [formData, setFormData] = useState({
        startDate: '',
        endDate: ''
    });

    useEffect(() => {
        getInitialValues();
    }, [])

    useEffect(() => {
        getInitialValues();
        clearAll();
    }, [selectedS124FilterOption])

    const getInitialValues = async () => {
        await getWarnings();
        await getMessageTypes();
        await getWarningNumbers();
        await getYears();
        updateS124V2activeKey('0');
        updateSelectedOption('All in-force warnings');
    }

    const handleNavWarningTypeChange = async (e) => {
        const warningType = e.target.value;
        updateSelectedNavigationWarningType(warningType !== '' ? warningType : '');
        updateClearWarningsFilter(true);
    };

    const handleMessageTypeChange = (e) => {
        const messageType = e.target.value; // Fixed typo here
        updateSelectedMessageType(messageType !== '' ? messageType : '');
        updateClearWarningsFilter(true);
    };

    const handleSearchChange = (e) => {
        const selectedValue = e.target.value;
        updateSelectedOption(selectedValue);
        setSelectedCancelWarningByYear([]);
        setSelectedWarningNumber('');
        setSelectedWarningYear('');
        setSelectedStartWarningNumberRange('');
        setSelectedStartWarningYear('');
        setSelectedEndWarningNumberRange('');
        setSelectedEndWarningYear('');
        setSelectedAllWarningByYear([]);
        setFormData({
            startDate: '',
            endDate: ''
        });

        updateClearWarningsFilter(true);
    };


    const formatDateTime = (dateTime) => {
        if (!dateTime) return '';
        const formattedDateTime = dateTime.replace('Z', '').slice(0, 19);
        return formattedDateTime;
    };

    const handleDateTimeChange = (e) => {
        const { id, value } = e.target;
        const updatedValue = value + 'Z';
        setFormData(prevState => ({
            ...prevState,
            [id]: updatedValue
        }));
        updateClearWarningsFilter(true);
    };

    useImperativeHandle(ref, () => ({
        childMethod() {
            clearAll();
        }
    }));

    const clearAll = () => {
        setFormData(prevState => ({
            ...prevState,
            startDate: '',
            endDate: ''
        }));
        updateClearWarningsFilter(false);
        updateSelectedNavigationWarningType('');
        updateSelectedMessageType('');
        updateSelectedOption('All in-force warnings');

        setSelectedCancelWarningByYear('');
        setSelectedAllWarningByYear('');
        setSelectedWarningNumber('');
        setSelectedWarningYear('');

        setSelectedStartWarningNumberRange('');
        setSelectedStartWarningYear('');

        setSelectedEndWarningNumberRange('');
        setSelectedEndWarningYear('');

        updateProductFilteredNavWarnings([]);
        updateS124V2activeKey('0');
        updateS124NavWarnSearchFilterNoResultFound(``);
        updateS124NavWarnSearchFilterTitle(``);
    }

    const handlesearchclik = () => {
        updateProductFilteredNavWarnings([]);
        updateS124NavWarnSearchFilterTitle('');
        updateS124NavWarnSearchFilterNoResultFound('');
    };

    const checkingLayerIsAddedToMap = () => {
        if (olMap) {
            const allLayers = olMap.getLayers().getArray();
            if (allLayers && Array.isArray(allLayers)) {
                return allLayers.some(layer => layer.get('title') === S124NavWarningGroupLayer && layer.getVisible() === true);
            }
        };
    }

    const handleSubmit = async () => {

        const layerExists = checkingLayerIsAddedToMap();

        if (layerExists) {
            updateClearWarningsFilter(true);
            if (selectedOption == 'select') {
                toast.warn('Please select search option');
                updateS124NavWarnSearchFilterNoResultFound(``);
                return;
            }

            if (selectedOption === 'In-force warning by date range') {

                if (formData.endDate == '' && formData.startDate == '') {
                    toast.warn("Start date and End date should not be empty.");
                    return;
                } else if (formData.endDate == '') {
                    toast.warn("End date should not be empty.");
                    return;
                } else if (formData.startDate == '') {
                    toast.warn("Start date should not be empty.");
                }
                if (formData.endDate < formData.startDate) {
                    toast.warn("End date must be greater than start date.");
                    return;
                }

                if (formData.endDate === formData.startDate) {
                    toast.warn("Start date and end date should not be the same.");
                    return;
                }
            }

            if (selectedOption === 'By Warning Number') {
                if (selectedWarningNumber.length === 0 || selectedWarningNumber[0] === undefined) {
                    toast.warn("Warning number should not be empty.");
                    return;
                } else if (selectedWarningYear.length === 0 || selectedWarningYear[0] === undefined) {
                    toast.warn("Year should not be empty.");
                    return;
                }
            }

            if (selectedOption === 'By Warning Number Range') {

                if (selectedStartWarningNumberRange.length === 0 || selectedStartWarningNumberRange[0] === undefined) {
                    toast.warn(" Start warning number should not be empty.");
                    return;
                } else if (selectedStartWarningYear.length === 0 || selectedStartWarningYear[0] === undefined) {
                    toast.warn("Start year should not be empty.");
                    return;
                } else if (selectedEndWarningNumberRange.length === 0 || selectedEndWarningNumberRange[0] === undefined) {
                    toast.warn("End warning number should not be empty.");
                    return;
                } else if (selectedEndWarningYear.length === 0 || selectedEndWarningYear[0] === undefined) {
                    toast.warn("End year should not be empty.");
                    return;
                } else if (Number(selectedStartWarningNumberRange[0]) >= Number(selectedEndWarningNumberRange[0])) {
                    toast.warn("End warning number must be greater than start warning number.");
                    return;
                }
            }

            if (selectedOption === 'All warnings by specific year') {
                if (selectedAllWarningByYear.length === 0 || selectedAllWarningByYear[0] === undefined) {
                    toast.warn("Year should not be empty.");
                    return;
                }
            }

            if (selectedOption === 'Cancelled warnings by specific year') {
                if (selectedCancelWarningByYear.length === 0 || selectedCancelWarningByYear[0] === undefined) {
                    toast.warn("Year should not be empty.");
                    return;
                }
            }

            const params = {
                warningType: selectedNavigationWarningType || '',
                messageType: selectedMessageType || '',
                searchType: selectedOption || '',
                startDate: formData.startDate,
                endDate: formData.endDate,
                warningNumber: selectedWarningNumber[0] || '',
                warningNumberYear: selectedWarningYear[0] || '',
                warningNumberStart: selectedStartWarningNumberRange[0] || '',
                warningNumberEnd: selectedEndWarningNumberRange[0] || '',
                warningNumberStartYear: selectedStartWarningYear[0] || '',
                warningNumberEndYear: selectedEndWarningYear[0] || '',
                specificYear: selectedAllWarningByYear[0] || '',
                cancellationYear: selectedCancelWarningByYear[0] || '',
            };
            const cleanedParams = Object.fromEntries(
                Object.entries(params).filter(([key, value]) => value !== '')
            );
            try {
                const response = await axios.post(`${S124NavigationalwarningsAPIs.productFilter_WarningSearch}`, cleanedParams);
                if (response.data != 'No Navigational Warnings available with the current search scenario') {
                    
                    if(response.data)
                    {
                        const effectiveUserRole = userRole || 'GUEST';
                        if (effectiveUserRole === 'GUEST') {
                            // Filter approved data for GUEST role
                            const approvedData = response.data.filter(item => item.nw_status === 'APPROVED');
                            if (approvedData.length > 0) {
                                updateProductFilteredNavWarnings(approvedData);
                                updateS124NavWarnSearchFilterNoResultFound('');
                            } else {
                                // No approved data found for GUEST
                                updateProductFilteredNavWarnings([]);
                                updateS124NavWarnSearchFilterNoResultFound('No Navigational Warnings found');
                            }
                        } 
                        else if(userRole==='ADMINISTRATOR')
                            {
                                const adminData = response.data.filter(item =>
                                    ['APPROVED', 'REJECTED', 'DRAFTED'].includes(item.nw_status)
                                );
                                if (adminData.length > 0) {
                                    updateProductFilteredNavWarnings(adminData);
                                    updateS124NavWarnSearchFilterNoResultFound('');
                                } else {
                                    // No approved data found for GUEST
                                    updateProductFilteredNavWarnings([]);
                                    updateS124NavWarnSearchFilterNoResultFound('No Navigational Warnings found');
                                }
     
                            }else{

                                const approvedData = response.data.filter(item => item.nw_status === 'APPROVED');
                                if (approvedData.length > 0) {
                                    updateProductFilteredNavWarnings(approvedData);
                                    updateS124NavWarnSearchFilterNoResultFound('');
                                } else {
                                    // No approved data found for GUEST
                                    updateProductFilteredNavWarnings([]);
                                    updateS124NavWarnSearchFilterNoResultFound('No Navigational Warnings found');
                                }

                            }
                }
                } else {
                    updateProductFilteredNavWarnings([]);
                    updateS124NavWarnSearchFilterTitle(`Filtered by ${selectedOption}`);
                    updateS124NavWarnSearchFilterNoResultFound(response?.data);
                }
                // setIsLoading(false);
                updateS124V2activeKey('');
            } catch (error) {
                toast.error('Unable to fetch navigational warnings due to network error, Please try after some time.');
                // setIsLoading(false);
            }
        } else {
            toast.info("The layer is not added to the map.");
        }

    }

    const renderInputsBasedOnOption = () => {
        switch (selectedOption) {
            case 'In-force warning by date range':
                return (
                    <Form className='mt-2' id='productFilterSearch'>
                        <Row>
                            <Col md={6} className="pe-1" title="StartDate">
                                <FloatingLabel label="Start Date" className='mb-2'>
                                    <Form.Control
                                        type="datetime-local"
                                        placeholder="StartDate"
                                        id="startDate"
                                        value={formatDateTime(formData.startDate)}
                                        step="2"
                                        onChange={handleDateTimeChange}
                                        max={currentDate}
                                    />
                                </FloatingLabel>
                            </Col>
                            <Col md={6} className="ps-1" title="EndDate">
                                <FloatingLabel label="End Date" className='mb-2'>
                                    <Form.Control
                                        type="datetime-local"
                                        placeholder="EndDate"
                                        id="endDate"
                                        value={formatDateTime(formData.endDate)}
                                        step="2"
                                        onChange={handleDateTimeChange}
                                        max={currentDate}
                                    />
                                </FloatingLabel>
                            </Col>
                        </Row>
                    </Form>
                );
            case 'By Warning Number':
                return (
                    <Row className='mt-2'>
                        <Col md className="pe-1" title='Warning Number'>
                            <CustomComboBox
                                id="typeHeadByWarningNumber"
                                label="Warning Number"
                                options={s124warningNumbers}
                                placeholder="Warning Number"
                                selected={selectedWarningNumber}
                                onChange={setSelectedWarningNumber}
                                className='mb-2'
                            />
                        </Col>
                        <Col md className="pe-1" title='Warning Number'>
                            <CustomComboBox
                                id="typeHeadByWarningNumberAndYear"
                                label="Year"
                                options={s124Years}
                                placeholder="Year"
                                selected={selectedWarningYear}
                                onChange={setSelectedWarningYear}
                                className='mb-2'
                            />
                        </Col>
                    </Row>
                );
            case 'By Warning Number Range':
                return (
                    <>
                        <Row>
                            <Col md className="pe-1" title='Warning Number'>
                                <CustomComboBox
                                    id="typeHeadByStartWarningNumberRange"
                                    label="Warning Number"
                                    options={s124warningNumbers}
                                    placeholder="Warning Number"
                                    selected={selectedStartWarningNumberRange}
                                    onChange={setSelectedStartWarningNumberRange}
                                    className='mb-2'
                                />
                            </Col>
                            <Col md className="ps-1" title='Warning Year'>
                                <CustomComboBox
                                    id="typeHeadByStartWarningYearRange"
                                    label="Year"
                                    options={s124Years}
                                    placeholder="Year"
                                    selected={selectedStartWarningYear}
                                    onChange={setSelectedStartWarningYear}
                                    className='mb-2'
                                />
                            </Col>
                        </Row>
                        <Row><Col className='text-center mb-2'>TO</Col></Row>
                        <Row>
                            <Col md className="pe-1" title='Warning Number'>
                                <CustomComboBox
                                    id="typeHeadByEndWarningNumberRange"
                                    label="Warning Number"
                                    options={s124warningNumbers}
                                    placeholder="Warning Number"
                                    selected={selectedEndWarningNumberRange}
                                    onChange={setSelectedEndWarningNumberRange}
                                    className='mb-2'
                                />
                            </Col>
                            <Col md className="ps-1" title='Warning Year'>
                                <CustomComboBox
                                    id="typeHeadByEndWarningYearRange"
                                    label="Year"
                                    options={s124Years}
                                    placeholder="Year"
                                    selected={selectedEndWarningYear}
                                    onChange={setSelectedEndWarningYear}
                                    className='mb-2'
                                />
                            </Col>
                        </Row>
                    </>
                );
            case 'All warnings by specific year':
                return (
                    <CustomComboBox
                        id="All-warning-by-year"
                        label="Year"
                        options={s124Years}
                        placeholder="Year"
                        selected={selectedAllWarningByYear}
                        onChange={setSelectedAllWarningByYear}
                        className='mb-2'
                    />
                );
            case 'Cancelled warnings by specific year':
                return (
                    <CustomComboBox
                        id="Cancelled-warning-by-year"
                        label="Year"
                        options={s124Years}
                        placeholder="Year"
                        selected={selectedCancelWarningByYear}
                        onChange={setSelectedCancelWarningByYear}
                        className='mb-2'
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div>
            <Accordion className='mb-2' activeKey={s124V2activeKey} onSelect={updateS124V2activeKey}>
                <Accordion.Item eventKey="0" onClick={handlesearchclik}>
                    <Accordion.Header>
                        <i className="bi bi-funnel me-1"></i>Search Navigational Warnings
                    </Accordion.Header>
                    <Accordion.Body className='p-3' style={{ position: 'relative' }}>
                        {s124FilterIsLoading && (
                            <StyledLoaderWraper>
                                <StyledLoaderInner />
                            </StyledLoaderWraper>
                        )}
                        <FloatingLabel label="Warning Type" className='mb-3'>
                            <Form.Select
                                id="warningType"
                                onChange={handleNavWarningTypeChange}
                                value={selectedNavigationWarningType}
                            >
                                <option value=''>All</option>
                                {s124WarningTypes && s124WarningTypes.map(option => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </Form.Select>
                        </FloatingLabel>
                        <FloatingLabel label="Message Type" className='mb-3'>
                            <Form.Select
                                id="messageType"
                                onChange={handleMessageTypeChange}
                                value={selectedMessageType}
                            >
                                <option value=''>All</option>
                                {s124MessageTypes && s124MessageTypes.map(option => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </Form.Select>
                        </FloatingLabel>
                        <FloatingLabel label="Search" className='mb-3'>
                            <Form.Select
                                id="searchOption"
                                onChange={handleSearchChange}
                                value={selectedOption}
                            >
                                {warningOptions.map((value, index) => (
                                    <option value={value} key={index}>{value}</option>
                                ))}
                            </Form.Select>
                        </FloatingLabel>
                        {renderInputsBasedOnOption()}
                        <div className='text-center'><Button variant='outline-secondary' className='mt-2' onClick={handleSubmit}>Search</Button></div>
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>
        </div>
    )
});

export default S124NavWarnProductFilter