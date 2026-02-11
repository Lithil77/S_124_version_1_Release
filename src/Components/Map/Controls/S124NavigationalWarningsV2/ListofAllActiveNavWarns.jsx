import React, { useEffect, useState, useContext, useMemo, useRef,useCallback } from 'react';
import {
    ListGroup, Stack, Form, Pagination,
    OverlayTrigger, Tooltip, Image, NavLink,Dropdown, Modal, Button, Row, Col, 
} from 'react-bootstrap';
import axios from 'axios';
import { toast } from 'react-toastify';
import { S124NavigationalwarningsAPIs,S124NavWarningGroupLayer } from '../../../../appConfig';
import { OLMapContext } from '../../../../Contexts/OlMapContext';
//import LineIcon from './images/line.svg';
import LineDraftIcon from './images/draftline.svg';
import PolygonDraftIcon from './images/draftpolygon.svg';
import PointDraftIcon from './images/draftpoint.svg';

import LineApprovedIcon from './images/approvedline.svg';
import PointApprovedIcon from './images/approvedpoint.svg';
import PolygonApprovedIcon from './images/approvedpolygon.svg';

import LineRejectedIcon from './images/rejectline.svg';
import PolygonRejectedIcon from './images/rejectpolygon.svg';
import PointRejectedIcon from './images/rejectpoint.svg';
import approve from './images/approve.svg';
import reject from './images/reject.svg';
import CustomConfirmModel from '../../../Reusable/CustomConfirmModel';
import S124NavWarnProductFilter from './S124NavWarnProductFilter/S124NavWarnProductFilter';
import { useUtility } from '../../../../Contexts/UtilityContext';
import FunnelClose from './images/funnel-close.svg';
import { saveAs } from 'file-saver';
import { XMLParser, XMLBuilder } from 'fast-xml-parser'; 


const ListofAllActiveNavWarns = () => {

    const { olMap, renderWarningHighlightedFeatures, refreshS124NavWarnMap,clearVectorSource,getMapClickFeatures } = useContext(OLMapContext);
    const { updateProductFilteredNavWarnings, productfilteredNavWarnings,
        s124NavWarnSearchFilterTitle, s124NavWarnSearchFilterNoResultFound, clearWarningsfilter, updateS124FeatureDeleteFlag,
        updateGuestRoleFeatureInfo, userRole,updateS124NavWarningOverLayVisible,updateAttributeQueryOverLayVisible } = useUtility();

    const [warnings, setWarnings] = useState([]);
    const [selectedwarning, setSelectedWarning] = useState(null);
    const registeredUser = sessionStorage.getItem('username');
    const [showModal, setShowModal] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [showGMLModal, setShowGMLModal] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isValid, setIsValid] = useState({});
    const [errors, setErrors] = useState({});
    const [invalidFields, setInvalidFields] = useState({});
   // const currentDate = new Date().toISOString().slice(0, 16);
    const [isReadOnly, setIsReadOnly] = useState(false);
    const [s124NavWarnDatasetTopicCategory, setS124NavWarnDatasetTopicCategory] = useState([]);
    const [s124NavWarnDatasetPurpose, setS124NavWarnDatasetPurpose] = useState([]);
    const [gmlData, setGmlData] = useState({});
    const [currentDate, setCurrentDate] = useState('');
  

    const initialFormData = {
        datasetFileIdentifier: '',
        datasetTitle: '',
        datasetReferenceDate: '',
        datasetLanguage: 'eng',
        datasetAbstract: '',
        datasetTopicCategory: 'biota',
        datasetPurpose: 'base',
        updateNumber: '',
    };

    const [formData, setFormData] = useState(initialFormData);


    const calculateItemsPerPage = () => {
        const windowHeight = window.innerHeight - 1;
        if (windowHeight >= 1200) {
            return 11;
        } else if (windowHeight >= 800) {
            return 9;
        } else if (windowHeight >= 600) {
            return 5;
        } else {
            return 5;
        }
    };

    const [itemsPerPage] = useState(calculateItemsPerPage());


   
    useEffect(() => {
       // setCurrentPage(1)
        if(userRole==='EDITOR'||userRole==='QA')
        {
            if(productfilteredNavWarnings.length===0)
            {
                getAllNavigationalWarnings();
            }
     
        }
        
    }, [productfilteredNavWarnings]);

    useEffect(() => {
        getNavWarningsInitialData();
    }, []);

   
    useEffect(() => {
        const warnlist = document.getElementById('activewarnlistcontainer');
        const mapvisible = document.getElementById('map-container');
        if (warnlist && mapvisible) {
            mapvisible.append(warnlist);
        }
    }, []);

    useEffect(() => {
        const today = new Date();
        const formattedDate =
        ('0' + today.getDate()).slice(-2) + '-' +
        ('0' + (today.getMonth() + 1)).slice(-2) + '-' +
        today.getFullYear();
       
        setCurrentDate(formattedDate);
    }, []);


    const getAllNavigationalWarnings = async () => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.getAllNavigationalWarnings}`);
            if (apiResponse?.data) {
                let filteredData = [];
    
                // Role-based filtering
                if (userRole === 'EDITOR') {
                    filteredData = apiResponse.data.filter(item => item.nw_status === 'DRAFTED'||item.nw_status === 'REJECTED');
                } else if (userRole === 'QA') {
                    filteredData = apiResponse.data.filter(item => item.nw_status === 'APPROVED' || item.nw_status === 'DRAFTED');
                }
               

                // Update filtered data state
                updateProductFilteredNavWarnings(filteredData.length > 0 ? filteredData : []);
    
            }
        } catch (error) {
            console.log('Error while fetching nav warning details', error);
        }
    }
    

    const handlelistclick = (warningId) => {
        clearVectorSource();
        const selectedWarnings = warnings.filter(warning => warning.datasetFileIdentifier === warningId);
        const vectorLayer = renderWarningHighlightedFeatures(selectedWarnings);
        var extent = vectorLayer.getSource().getExtent();
        olMap.addLayer(vectorLayer);
        const shrinkFactor = 0.9;
        const centerX = (extent[0] + extent[2]) / 2;
        const centerY = (extent[1] + extent[3]) / 2;
        const newWidth = (extent[2] - extent[0]) * shrinkFactor;
        const newHeight = (extent[3] - extent[1]) * shrinkFactor;
        const newExtent = [
            centerX - newWidth / 2,
            centerY - newHeight / 2,
            centerX + newWidth / 2,
            centerY + newHeight / 2
        ];
        olMap.getView().fit(newExtent, {
            padding: [100, 100, 100, 100],
            minResolution: 10,
            duration: 1000
        });
       
    };

    const handledelete = (warningId) => {
        setShowModal(true);
        setSelectedWarning(warningId);
    };

    const handles124Navigationalwarningdelete = (warningId) => {

        axios.delete(`${S124NavigationalwarningsAPIs.deleteS124NavigationalWarning}/${warningId}`)
            .then(response => {
                if (response.data === 'Navigational warning deleted successfully') {
                    toast.success(response.data);
                updateProductFilteredNavWarnings(prevWarnings => {
                    const updatedWarnings = prevWarnings.filter(warning => warning.datasetFileIdentifier !== warningId);
                    const totalItems = updatedWarnings.length;
                    const totalPages = Math.ceil(totalItems / itemsPerPage);
                    if (currentPage > totalPages) {
                        handlePageChange(currentPage - 1);
                    }
                    return updatedWarnings;
                });
                    setSelectedWarning(null);
                    refreshS124NavWarnMap();
                    updateS124FeatureDeleteFlag(true);
                    updateAttributeQueryOverLayVisible(false);
                    updateS124NavWarningOverLayVisible(false);
                    clearVectorSource();
                } else if (response.data === 'No active warning found with the ID') {
                    toast.warning(response.data);
                }
            })
            .catch(error => {
                toast.error('Navigational warning delete failed due to network error, Please try after some time.');
            });
    };

    const handleimport = async (id, format) => {
        if(format === 'GML'){
        try {
            const response = await axios.get(S124NavigationalwarningsAPIs.exportfiles(id, format), {
                responseType: 'text', 
            });


            if(response.data)
            {
                setGmlData(response.data);

                try {
                    const parser = new XMLParser({
                        ignoreAttributes: false, 
                        attributeNamePrefix: '', 
                        textNodeName: 'text', 
                        ignoreNameSpace: false, 
                        parseAttributeValue: true, 
                        trimValues: true, 
                        arrayMode: false,
                    });
            
                    // Parse the XML content to JSON
                    const jsonObj = parser.parse(response.data);
                    setShowGMLModal(true);
                    setIsReadOnly(true);
                    getNavWarningsInitialData();
                    
                    bindDataToForm(jsonObj);
                } catch (error) {
                    console.error("Error while parsing the GML file:", error);
                }
            }
           
        } catch (error) {
            console.error(error);
        } 

        }else{
             try {
            const response = await axios.get(S124NavigationalwarningsAPIs.exportfiles(id, format), {
                responseType: 'text', 
            });
    
            if (!response.data.trim()) {
                toast.warn('No data found for this export type.');
                return;
            }
            const blob = new Blob([response.data], { type: 'application/x-yaml;charset=UTF-8' });
            saveAs(blob, `${id}.${format}`);
            toast.success(`${id}.${format} has been successfully downloaded.`);
        } catch (error) {
            toast.error('Navigational warning download failed due to network error, Please try after some time.');
        }
        }
      
    };

    const bindDataToForm = (jsonObj) => {
        const dataset = jsonObj["S124:Dataset"];
        const datasetInfo = dataset["S100:DatasetIdentificationInformation"];
        setFormData({
            datasetFileIdentifier: datasetInfo["S100:datasetFileIdentifier"] || '', 
            datasetTitle: datasetInfo["S100:datasetTitle"] || '',
            datasetReferenceDate: datasetInfo["S100:datasetReferenceDate"] || '',
            datasetLanguage: datasetInfo["S100:datasetLanguage"] || '',
            datasetAbstract: datasetInfo["S100:datasetAbstract"] || '',
            datasetTopicCategory: datasetInfo["S100:datasetTopicCategory"] 
            ? datasetInfo["S100:datasetTopicCategory"].toUpperCase() 
            : '', 
        datasetPurpose: datasetInfo["S100:datasetPurpose"] 
            ? datasetInfo["S100:datasetPurpose"].toUpperCase() 
            : '', 
            updateNumber: datasetInfo["S100:updateNumber"] !== undefined 
            ? String(datasetInfo["S100:updateNumber"]) 
            : '' 
        });
    };
    
    const getNavWarningsInitialData = async () => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.navWarning_Enums}`);
            if (apiResponse?.data) {
                const apiResponseData = apiResponse.data;
                setS124NavWarnDatasetTopicCategory(apiResponseData['datasetTopicCategory']);
                setS124NavWarnDatasetPurpose(apiResponseData['datasetPurpose'])

            }
        } catch (error) {
            console.log('Error while fetching nav warning details', error);
        }
    }


    const handleInputChange = (e) => {
        const { id, value } = e.target;
    
        if (id === "datasetReferenceDate") {
            
            const [year, month, day] = value.split('-');
            const formattedDate = `${year}-${month}-${day}`;
            
            
            setFormData({
                ...formData,
                [id]: formattedDate  
            });
    
            validateField(id, formattedDate);
        } else {
           
            setFormData({
                ...formData,
                [id]: value
            });
    
            
            validateField(id, value);
        }
    
        setErrors((prevErrors) => ({
            ...prevErrors,
            [id]: ''  
        }));
    };

   
    const validateField = (field, value) => {
        
        // Validation patterns
        const allStepsValidations = {
            'datasetFileIdentifier': null,
            'datasetTitle': /^[a-zA-Z!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]{1,255}$/,
            'datasetReferenceDate': /^\d{4}-\d{2}-\d{2}$/,
            'datasetLanguage': /^[a-zA-Z!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]+$/,
            'datasetAbstract': /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]{1,255}$/,
            'updateNumber': /^\d+$/,
        };
    
        const pattern = allStepsValidations[field];
        let isValid = true;
        let error = '';
    
        // Validate the field
        if (!value) {
            isValid = false;
            error = `${field} is required`;
        } else if (pattern && !pattern.test(value)) {
            isValid = false;
            error = `${field} is invalid`;
           
        }
    
        // Update error messages
        setErrors(prevErrors => ({
            ...prevErrors,
            [field]: error 
        }));
    
        // Update valid state for the field
        setIsValid(prevValidFlags => ({
            ...prevValidFlags,
            [field]: isValid
        }));
    
        // Update invalid fields state
        setInvalidFields(prevInvalidFields => {
            const updatedInvalidFields = { ...prevInvalidFields };
            if (isValid) {
                delete updatedInvalidFields[field]; // Remove from invalid fields if valid
            } else {
                updatedInvalidFields[field] = true; // Mark as invalid if not valid
            }
            return updatedInvalidFields;
        });
    };
    
    
    const handleKeyDown = (e) => {
        if (e.key === 'e' || e.key === 'E' || e.key === '+' || e.key === '-') {
            e.preventDefault();
        }
    };

    
    const handleSubmit = (e) => {
        e.preventDefault();
    
        const fieldsToValidate = [
            'datasetFileIdentifier',
            'datasetTitle',
            'datasetReferenceDate',
            'datasetLanguage',
            'datasetAbstract',
            'updateNumber',
        ];

        const allStepsValidations = {
            'datasetFileIdentifier': null, 
            'datasetTitle': /^[a-zA-Z!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]+$/,
            'datasetReferenceDate': /^\d{4}-\d{2}-\d{2}$/,
            'datasetLanguage': /^[a-zA-Z!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]+$/,
            'datasetAbstract': /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]+$/, 
            'updateNumber': /^\d+$/, 
        };
    
        let allFieldsValid = true;
        let newErrors = {};
    
        // Validate each field
        fieldsToValidate.forEach((field) => {
            const value = formData[field];
            const pattern = allStepsValidations[field];
            let isValid = true;
            let error = '';
    
            if (!value) {
                isValid = false;
                error = `${field} is required`;
            } else if (pattern && !pattern.test(value)) {
                isValid = false;
                error = `${field} is invalid`;
            }
    
            newErrors[field] = error;
    
           
            if (!isValid) {
                allFieldsValid = false;
            }
    
            setIsValid((prevValidFlags) => ({
                ...prevValidFlags,
                [field]: isValid,
            }));
        });
    
        setErrors(newErrors);
    
        if (allFieldsValid) {
            updateXMLWithFormData(gmlData, formData);
            setFormData(initialFormData);
            setShowGMLModal(false);
        } else {
            console.log('Form contains invalid fields. Please correct the errors.');
        }
    };
    
const updateXMLWithFormData = (xmlString, formData) => {
    
        xmlString = xmlString.replace(/<S100:encodingSpecification>.*<\/S100:encodingSpecification>/, `<S100:encodingSpecification>S-100 Part 10b</S100:encodingSpecification>`);
        xmlString = xmlString.replace(/<S100:encodingSpecificationEdition>.*<\/S100:encodingSpecificationEdition>/, `<S100:encodingSpecificationEdition>1.0</S100:encodingSpecificationEdition>`);
        xmlString = xmlString.replace(/<S100:productIdentifier>.*<\/S100:productIdentifier>/, `<S100:productIdentifier>S-124</S100:productIdentifier>`);
        xmlString = xmlString.replace(/<S100:productEdition>.*<\/S100:productEdition>/, `<S100:productEdition>${''}</S100:productEdition>`);
        xmlString = xmlString.replace(/<S100:applicationProfile>.*<\/S100:applicationProfile>/, `<S100:applicationProfile>Active NAVWARNs</S100:applicationProfile>`);
        xmlString = xmlString.replace(/<S100:datasetFileIdentifier>.*<\/S100:datasetFileIdentifier>/, `<S100:datasetFileIdentifier>${formData.datasetFileIdentifier}</S100:datasetFileIdentifier>`);
        xmlString = xmlString.replace(/<S100:datasetTitle>.*<\/S100:datasetTitle>/, `<S100:datasetTitle>${formData.datasetTitle}</S100:datasetTitle>`);
        xmlString = xmlString.replace(/<S100:datasetReferenceDate>.*<\/S100:datasetReferenceDate>/, `<S100:datasetReferenceDate>${formData.datasetReferenceDate}</S100:datasetReferenceDate>`);
        xmlString = xmlString.replace(/<S100:datasetLanguage>.*<\/S100:datasetLanguage>/, `<S100:datasetLanguage>${formData.datasetLanguage}</S100:datasetLanguage>`);
        xmlString = xmlString.replace(/<S100:datasetAbstract>.*<\/S100:datasetAbstract>/, `<S100:datasetAbstract>${formData.datasetAbstract}</S100:datasetAbstract>`);
        xmlString = xmlString.replace(/<S100:datasetTopicCategory>.*<\/S100:datasetTopicCategory>/, `<S100:datasetTopicCategory>${formData.datasetTopicCategory}</S100:datasetTopicCategory>`);
        xmlString = xmlString.replace(/<S100:datasetPurpose>.*<\/S100:datasetPurpose>/, `<S100:datasetPurpose>${formData.datasetPurpose}</S100:datasetPurpose>`);
        xmlString = xmlString.replace(/<S100:updateNumber>.*<\/S100:updateNumber>/, `<S100:updateNumber>${formData.updateNumber}</S100:updateNumber>`);
    
        // Return the updated XML string
      
       saveXMLAsFile(xmlString, formData.datasetFileIdentifier);
      
        return xmlString;

};
const saveXMLAsFile = (xmlContent, fileName) => {
    const blob = new Blob([xmlContent], { type: 'application/gml+xml;charset=UTF-8' });
    saveAs(blob, `${fileName}.GML`);
    toast.success(`${fileName}.GML has been successfully downloaded.`);
};


    const handleDropdownClick = (index, e) => {
        e.stopPropagation();
        setActiveDropdown((prevIndex) => (prevIndex === index ? null : index));
    };
    

    const handleClose = () => {
        setFormData(initialFormData);
        setShowGMLModal(false);
        setErrors({});
    };
   
   
    const parsePublicationDate = (publicationDate) => {
        if (!publicationDate) return { date: '', time: '' };
        const [date, timeWithZone] = publicationDate.split('T');
        const time = timeWithZone.replace('Z', '');
        return { date, time };
    };

   
    const getIconForGeometryType = (geometryType, warningStatus) => {
        switch (warningStatus) {
            case 'DRAFTED':
                switch (geometryType) {
                    case 'Line':
                        return <Image src={LineDraftIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    case 'Polygon':
                        return <Image src={PolygonDraftIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    case 'Point':
                        return <Image src={PointDraftIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    default:
                        return null;
                }
            case 'APPROVED':
                switch (geometryType) {
                    case 'Line':
                        return <Image src={LineApprovedIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    case 'Polygon':
                        return <Image src={PolygonApprovedIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    case 'Point':
                        return <Image src={PointApprovedIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    default:
                        return null;
                }
            case 'REJECTED':
                switch (geometryType) {
                    case 'Line':
                        return <Image src={LineRejectedIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    case 'Polygon':
                        return <Image src={PolygonRejectedIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    case 'Point':
                        return <Image src={PointRejectedIcon} style={{ width: '30px', height: '30px' }}></Image>;
                    default:
                        return null;
                }
            default:
                return null;
        }
    };
    

    const handlePageChange = (pageNumber) => {
       
        setCurrentPage(pageNumber);
    };

    const currentItems = useMemo(() => {
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
       setWarnings(productfilteredNavWarnings);
        return productfilteredNavWarnings.slice(indexOfFirstItem, indexOfLastItem);
    }, [productfilteredNavWarnings, currentPage, itemsPerPage]);

    const pageNumbers = Math.ceil(productfilteredNavWarnings.length / itemsPerPage);

    const handleCloseModal = () => {
        setShowModal(false);
    }

    const childRef = useRef();

    const handlefiltereset = () => {
        if (childRef.current) {
            childRef.current.childMethod();
        }
        setCurrentPage(1);
    };
   
    const handleStatusChange = async (status,warningIdentifier,geometrytype) => {
        const requestBody = {
            dataset_file_Identifier: warningIdentifier, 
            status: status
        };
    
        try {
            const response = await fetch(`${S124NavigationalwarningsAPIs.navigationalWarningStatus}`, {
                method: 'POST',
                body: JSON.stringify(requestBody),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
    
            if (response.ok) {
                const responseData = await response.text(); 
                if(responseData)
                {
               toast.success(responseData);

               if(userRole=='QA')
               {
                updateProductFilteredNavWarnings(prevWarnings => {
                    const updatedWarnings = prevWarnings.map(warning =>
                        warning.datasetFileIdentifier === warningIdentifier
                            ? { ...warning, nw_status: status }
                            : warning
                    );
                
                    const filteredWarnings = updatedWarnings.filter(warning => {
                        if (warning.datasetFileIdentifier === warningIdentifier && warning.nw_status === 'REJECTED') {
                            return false;
                        }

                        if (warning.nw_status === 'REJECTED' && warning.role === 'QA') {
                            return false;
                        }
                        return true;
                    });
                
                    const totalItems = filteredWarnings.length;
                    const itemsPerPage = 10;
                    const totalPages = Math.ceil(totalItems / itemsPerPage);
                
                    let newCurrentItems = [];
                    
                    if (currentPage > totalPages) {
                        handlePageChange(currentPage - 1);
                    } else {
                        newCurrentItems = filteredWarnings.slice(
                            (currentPage - 1) * itemsPerPage,
                            currentPage * itemsPerPage
                        );
                    }
                    return newCurrentItems;
                });
               
            if(olMap)
            {
                const layersList = olMap.getLayers().getArray();
                layersList.forEach((layer) => {
                    const layerTitle = layer.get('title');
                    if (layerTitle === S124NavWarningGroupLayer) {
                        const params = layer.getSource().getParams();
                        params.cql_filter = `status IN ('DRAFTED', 'APPROVED')`;
                       layer.getSource().updateParams(params);
                        layer.getSource().refresh();
                    }
                });
            }
            
            }else{
                updateProductFilteredNavWarnings(prevWarnings =>
                    prevWarnings.map(warning =>
                        warning.datasetFileIdentifier === warningIdentifier
                            ? { ...warning, nw_status: status }
                            : warning
                    )
                );  

                if(olMap)
                {
                    const layersList = olMap.getLayers().getArray();
                    layersList.forEach((layer) => {
                        const layerTitle = layer.get('title');
                        if (layerTitle === S124NavWarningGroupLayer) {
                        if (layer) {
                            layer.getSource().updateParams({ _: Date.now() });
                            olMap.render();
                        }
                        }
                    });
                }
            }
                }
            } 
        } catch (error) {
            toast.error('Navigational warning fetching status failed due to network error, Please try after some time.');
            
        }
    };
    
    return (
        <div>
             {userRole!='QA' && userRole!='EDITOR'&&(
            <Form>
               
                <S124NavWarnProductFilter ref={childRef}></S124NavWarnProductFilter>
   
            </Form>
             )}


            <Stack direction='horizontal' className='pb-1'>
                <div>
                    {s124NavWarnSearchFilterTitle}
                </div>
                {clearWarningsfilter && <div className='ms-auto'>
                    <NavLink style={{ textDecoration: 'underline' }}>
                        <h6 className="mb-0" onClick={handlefiltereset} style={{ fontWeight: '400', color: 'rgba(var(--bs-body-color-rgb),.80)' }}>
                            <i>
                                <img src={FunnelClose} style={{ width: '16px', height: '16px' }} className="me-1" />
                            </i>
                            Clear Filter
                        </h6>
                    </NavLink>
                </div>}
            </Stack>
          
            {productfilteredNavWarnings.length > 0 ?
                <>
                    
<ListGroup defaultActiveKey="#link1" style={{ overflow: 'auto', height: `calc(100vh - 280px)` }}>
    {currentItems.map((warning, index) => {
        const { date, time } = parsePublicationDate(warning.publicationDate);
        return (
            <ListGroup.Item action key={index} className='px-2'>
                <Stack direction='horizontal' onClick={() => handlelistclick(warning.datasetFileIdentifier)}>
                    {/* Geometry icon */}
                    <div className='me-3'>{getIconForGeometryType(warning.geometryType, warning.nw_status)}</div>

                    {/* Information section */}
                    <div style={{ color: 'rgba(var(--bs-body-color-rgb),.80)', fontWeight: '400' }} className='w-100'>
                        <h6 className='mb-0' style={{ fontWeight: '400' }}>{warning.datasetFileIdentifier}</h6>
                        <OverlayTrigger
                            trigger={['hover', 'focus']}
                            delay={{ show: 500, hide: 500 }}
                            placement='top'
                            overlay={<Tooltip id={`tooltip-${index}`} style={{ backgroundColor: '#fefefe', color: '#000' }}>{warning.information}</Tooltip>}
                        >
                            <div className='mb-0 paraoverflow'>{warning.information}</div>
                        </OverlayTrigger>
                        <Stack direction='horizontal'>
                        <div className='small me-1'>
                        <span>Date: {date} | </span>
                        <span>Time: {time}</span>
                        </div>
                    {/* Right-aligned action buttons */}
                    <div className='ms-auto mt-auto ps-1'>
                        {registeredUser && (
                            <>
                                    <Stack direction='horizontal' gap={2}>
                                        {/* Q&A specific actions */}
                                        {['QA', 'ADMINISTRATOR'].includes(userRole) && (
                                            <>
                                             <img     
                                                src={approve}  
                                                className="me-1" 
                                                title='Approve' 
                                                alt='Approve'  
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleStatusChange('APPROVED', warning.datasetFileIdentifier,warning.geometryType);
                                                }}
                                                style={{ 
                                                    width: '16px', 
                                                    height: '16px',
                                                    cursor: 'pointer'
                                                }}
                                                />
                                             <img 
                                                src={reject}  
                                                className="me-1" 
                                                title='Reject' 
                                                alt='Reject'  
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleStatusChange('REJECTED', warning.datasetFileIdentifier,warning.geometryType);
                                                }}
                                                style={{ 
                                                    width: '12px', 
                                                    height: '12px',
                                                    cursor: 'pointer' 
                                                }}
                                                />

                                               
                                            </>
                                        )}
                                         {/* Download YAML/GML for GUEST and EDITOR */}
                                         {[ 'GUEST','ADMINISTRATOR'].includes(userRole) && (
                                            <Dropdown show={activeDropdown === index} onClick={(e) => handleDropdownClick(index, e)}>
                                                <Dropdown.Toggle variant="outline-secondary" className='border-0 px-1' size='sm' id="dropdown-basic">
                                                    <i className='bi bi-download' title='Download'></i>
                                                </Dropdown.Toggle>

                                                <Dropdown.Menu>
                                                    <Dropdown.Item onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleimport(warning.datasetFileIdentifier, 'YAML');
                                                        setActiveDropdown(null);
                                                    }}>YAML</Dropdown.Item>
                                                    <Dropdown.Item onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleimport(warning.datasetFileIdentifier, 'GML');
                                                        setActiveDropdown(null);
                                                    }}>GML</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        )}
                                         {/* Delete action for EDITOR */}
                                         {['EDITOR', 'ADMINISTRATOR'].includes(userRole) && (
                                            <i className='bi bi-trash3' title='Delete'
                                               onClick={(e) => {
                                                   e.stopPropagation();
                                                   handledelete(warning.datasetFileIdentifier);
                                               }}>
                                            </i>
                                        )}
                                        {!['EDITOR', 'ADMINISTRATOR','GUEST','QA'].includes(userRole) && (
                                            <Dropdown show={activeDropdown === index} onClick={(e) => handleDropdownClick(index, e)}>
                                                <Dropdown.Toggle variant="outline-secondary" className='border-0 px-1' size='sm' id="dropdown-basic">
                                                    <i className='bi bi-download' title='Download'></i>
                                                </Dropdown.Toggle>

                                                <Dropdown.Menu>
                                                    <Dropdown.Item onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleimport(warning.datasetFileIdentifier, 'YAML');
                                                        setActiveDropdown(null);
                                                    }}>YAML</Dropdown.Item>
                                                    <Dropdown.Item onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleimport(warning.datasetFileIdentifier, 'GML');
                                                        setActiveDropdown(null);
                                                    }}>GML</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                             )}
                                    </Stack>
                               
                            </>
                        )}
                    </div>
                        </Stack>
                    </div>

                </Stack>
            </ListGroup.Item>
        );
    })}
</ListGroup>


                    <hr className='my-2' />
                    <nav style={{ overflow: 'auto' }}>
                    <Pagination className="justify-content-center mb-0">
                    {/* Previous Button */}
                    <Pagination.Prev
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    />

                    {/* Display page 1 */}
                    <Pagination.Item
                        active={currentPage === 1}
                        onClick={() => handlePageChange(1)}
                    >
                        1
                    </Pagination.Item>

                    {/* Conditionally show ellipsis if currentPage > 3 */}
                    {currentPage > 3 && <Pagination.Ellipsis />}

                    {/* Display pages around the current page (maximum 3 pages around the current page) */}
                    {Array.from({ length: pageNumbers }, (_, index) => {
                        const pageNumber = index + 1;
                        
                        if (pageNumber > 1 && pageNumber < pageNumbers && Math.abs(currentPage - pageNumber) <= 1) {
                        return (
                            <Pagination.Item
                            key={pageNumber}
                            active={currentPage === pageNumber}
                            onClick={() => handlePageChange(pageNumber)}
                            >
                            {pageNumber}
                            </Pagination.Item>
                        );
                        }
                        return null;
                    })}

                    {/* Conditionally show ellipsis if there are more than 3 pages remaining */}
                    {currentPage < pageNumbers - 2 && <Pagination.Ellipsis />}

                    {/* Display the last page */}
                    {pageNumbers > 1 && (
                        <Pagination.Item
                        active={currentPage === pageNumbers}
                        onClick={() => handlePageChange(pageNumbers)}
                        >
                        {pageNumbers}
                        </Pagination.Item>
                    )}

                    {/* Next Button */}
                    <Pagination.Next
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === pageNumbers}
                    />
                    </Pagination>

                    </nav>
                </> : <>
                    {s124NavWarnSearchFilterNoResultFound != '' && <ListGroup>
                        <ListGroup.Item>
                            <span className='text-center'>{s124NavWarnSearchFilterNoResultFound}</span>
                        </ListGroup.Item>
                    </ListGroup>}
                </>
            }
            <CustomConfirmModel
            show={showModal} title="S-124 Navigational Warning"
            content={'Are you sure you want to delete S-124 Navigational Warning ?'}
            onHide={handleCloseModal} onSaveChanges={() => handles124Navigationalwarningdelete(selectedwarning)} />

            <Modal show={showGMLModal} onHide={handleClose} backdrop="static">
            <Modal.Header closeButton>
            <Modal.Title>Dataset Information</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <Form id='stepperForm'>
            <Row>
            <Col md className='pe-1' title='Dataset File Identifier'>
            <Form.Floating className="mb-3">
            <Form.Control
            type="text"
            placeholder="Dataset File Identifier"
            id="datasetFileIdentifier"
            value={formData.datasetFileIdentifier}
            onChange={handleInputChange}
            readOnly={isReadOnly}
            isInvalid={!!errors.datasetFileIdentifier}
            isValid={isValid.datasetFileIdentifier && formData.datasetFileIdentifier !== ''}
            />
           <label htmlFor="datasetFileIdentifier">
           <Stack direction="horizontal">
           <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
           Dataset File Identifier
          </label>
         <span className="text-danger"> *</span>
         </Stack>
         </label>
        </Form.Floating>
        </Col>
        <Col md className='ps-1' title='Dataset Title'>
        <Form.Floating className="mb-3">
        <Form.Control
            type="text"
            placeholder="Dataset Title"
            id="datasetTitle"
            value={formData.datasetTitle}
            onChange={handleInputChange}
            //readOnly={isReadOnly}
        isInvalid={!!errors.datasetTitle}
        isValid={isValid.datasetTitle && formData.datasetTitle !== ''}
            />
            <label htmlFor="datasetTitle">
            Dataset Title <span className="text-danger">*</span>
            </label>
            {invalidFields.datasetTitle && (
            <OverlayTrigger
            placement="top"
            overlay={<Tooltip id="tooltip-datasetTitle">Please enter text beyond 255 characters only. Numbers and special characters are not allowed.</Tooltip>}
            >
        <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
            </OverlayTrigger>
            )}
        </Form.Floating>
        </Col>
        </Row>                                               
        <Row>
        <Col md={6} className='pe-1' title='Dataset Reference Date'>
        <Form.Floating className='mb-3'>
        <Form.Control
        type="date"
        placeholder="Dataset Reference Date"
        id="datasetReferenceDate"
        value={formData.datasetReferenceDate}
        onChange={handleInputChange}
        max={currentDate}  // Ensure currentDate is in YYYY-MM-DD format
        isInvalid={!!errors.datasetReferenceDate}
        isValid={isValid.datasetReferenceDate && formData.datasetReferenceDate !== ''}/>
        <label htmlFor="datasetReferenceDate">
        <Stack direction="horizontal">
        <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
        Dataset Reference Date
        </label>
    <span className="text-danger"> *</span>
    </Stack>
    </label>
    </Form.Floating>
    </Col>
    <Col md={6} className='ps-1' title='Dataset Language'>
    {/* <Form.Floating className='mb-3'>
    <Form.Select id="datasetLanguage"
        value={formData.datasetLanguage} 
        onChange={handleInputChange}>
        </Form.Select>
        <label htmlFor='datasetLanguage'>Dataset Language <span className='text-danger'>*</span></label>
        </Form.Floating> */}

<Form.Floating className='mb-3'>
     <Form.Control
     type="text"
     placeholder="Dataset Language"
     id="datasetLanguage"
     value={formData.datasetLanguage}
     onChange={handleInputChange}
     readOnly={isReadOnly}
     isInvalid={!!errors.datasetLanguage}
     isValid={isValid.datasetLanguage && formData.datasetLanguage !== ''}
     />
    <label htmlFor="datasetLanguage">
    <Stack direction="horizontal">
    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
    Dataset Language
    </label>
    <span className="text-danger"> *</span>
     </Stack>
    </label>
   {invalidFields.datasetLanguage && (
    <OverlayTrigger
    placement="top" overlay={<Tooltip id="tooltip-datasetLanguage">Please enter text only</Tooltip>}>
     <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
    </OverlayTrigger>
    )}
    </Form.Floating>
        </Col>
    </Row>
     <Row>
     <Col md className='pe-1' title='Dataset Abstaract'>
     <Form.Floating className='mb-3'>
     <Form.Control
     type="text"
     placeholder="Dataset Abstract"
     id="datasetAbstract"
     value={formData.datasetAbstract}
     onChange={handleInputChange}
     isInvalid={!!errors.datasetAbstract}
     isValid={isValid.datasetAbstract && formData.datasetAbstract !== ''}
     />
    <label htmlFor="datasetAbstract">
    <Stack direction="horizontal">
    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
     Dataset Abstract
    </label>
    <span className="text-danger"> *</span>
     </Stack>
    </label>
   {invalidFields.datasetAbstract && (
    <OverlayTrigger
    placement="top" overlay={<Tooltip id="tooltip-datasetAbstract">Please enter text beyond 255 characters only</Tooltip>}>
     <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
    </OverlayTrigger>
    )}
    </Form.Floating>
    </Col>
    <Col md className='ps-1' title='Dataset Topic Category'>
    <Form.Floating className='mb-3'>
    <Form.Select id="datasetTopicCategory" value={formData.datasetTopicCategory} onChange={handleInputChange}
    >
    { s124NavWarnDatasetTopicCategory && 
     s124NavWarnDatasetTopicCategory
    .sort((a, b) => a.localeCompare(b)) // Sort alphabetically
    .map((option, index) => {
    return (
    <option
    key={option + index}
    value={option}
    >
    {option}
    </option>
     );
    })
    }
    </Form.Select>
    <label htmlFor='datasetTopicCategory'>Dataset Topic Category <span className='text-danger'>*</span></label>
    </Form.Floating>
    </Col>
    </Row>
     <Row>
    <Col md className='pe-1' title='Dataset Purpose'>
    <Form.Floating className='mb-3'>
    <Form.Select id="datasetPurpose" value={formData.datasetPurpose} onChange={handleInputChange}
    >
    { s124NavWarnDatasetPurpose && 
    s124NavWarnDatasetPurpose
    .sort((a, b) => a.localeCompare(b)) // Sort alphabetically
    .map((option, index) => {
     return (
    <option
     key={option + index}
    value={option}
    >
    {option}
    </option>
    );
   })
    }
    </Form.Select>
    <label htmlFor='datasetPurpose'>Dataset Purpose <span className='text-danger'>*</span></label>
    </Form.Floating>
    </Col>
   <Col md className='ps-1' title='Update Number'>
    <Form.Floating className='mb-3'>
    <Form.Control
    type="number"
    placeholder="Update Number"
    id="updateNumber"
    value={formData.updateNumber}
    onChange={handleInputChange}
    onKeyDown={handleKeyDown}
    isInvalid={!!errors.updateNumber}
    isValid={isValid.updateNumber && formData.updateNumber !== ''} />
    <label htmlFor="updateNumber">
     <Stack direction="horizontal">
    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
     Update Number
     </label>
    <span className="text-danger"> *</span>
    </Stack>
     </label>
    {invalidFields.updateNumber && (
    <OverlayTrigger
    placement="top"
    overlay={<Tooltip id="tooltip-datasetPurpose">Please enter a positive number. Number values and non-numeric characters are not allowed.</Tooltip>} >
   <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
   </OverlayTrigger>
     )}
    </Form.Floating>
    </Col>
    </Row>
    </Form>
     </Modal.Body>
    
     <Modal.Footer>
     <Button variant="primary" onClick={handleSubmit}>Ok</Button>
    <Button variant="secondary" onClick={handleClose}>Cancel</Button>
    </Modal.Footer>
    </Modal>
    </div>
    );
};

export default ListofAllActiveNavWarns;