import React, { useState, useEffect, useRef, useContext } from 'react';
import {
    Button, ButtonGroup, Card, Form,
    ListGroup, ListGroupItem, Row, Col, CardHeader, CardBody, CardFooter, Stack, OverlayTrigger, Tooltip
} from 'react-bootstrap';
import axios from 'axios';
import yaml from 'js-yaml';
import { toast } from 'react-toastify';
import { OLMapContext } from '../../../../Contexts/OlMapContext';
import { initializeDrawAndVectorLayers } from './Utils';
import { S124NavigationalwarningsAPIs } from '../../../../appConfig';
import { useUtility } from '../../../../Contexts/UtilityContext';
import CustomConfirmModel from '../../../Reusable/CustomConfirmModel';
import {
    name_Of_Series, country_List, navwarn_TypeGeneral,
    warning_Type, NavWar_Type_Details, agency_Responsible_For_Production,
    int_Service, dataset_Language
} from './Data/S124NavWarningsStaticData';
import { S124_KEYS, S100_KEYS } from './S124NavWarnProductFilter/Config/Config';

const AdvancedForm = ({ onResetFormData, onEditCancel, onGeometryDisbledClick, currentStep, setCurrentStep, s124formData }) => {

    const { s124edit, featureInfoRecords, updateS124edit, s124listvalue, getWarnings, getWarningNumbers, getYears,
        getMessageTypes, unregisterFeatureInfoClickHandlers, registerFeatureInfoClickHandler,
        updateS124listvalue, updateS124V2activeKey, updateSelectedOption } = useUtility();
    const { olMap, stopDrawAction, refreshS124NavWarnMap, hightLightSelectedFeature, clearVectorSource } = useContext(OLMapContext);
    const totalSteps = 3;
    const step1Ref = useRef(null);
    const step2Ref = useRef(null);
    const step3Ref = useRef(null);
    const [setYamlContent] = useState('');
    const [jsonObject, setJsonObject] = useState(null);
    const fileInputRef = useRef(null);
    const [errors, setErrors] = useState({});
    const [lineButtonActive, setLineButtonActive] = useState(false);
    const [polygonButtonActive, setPolygonButtonActive] = useState(false);
    const [pointButtonActive, setPointButtonActive] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [updatedJsonObject, setUpdatedJsonObject] = useState(null);
    const datasetReferenceDateRef = useRef(null);
    const editionDateRef = useRef(null);
    const publicationDateRef = useRef(null);
    const cancellationDateRef = useRef(null);
    const dateStartRef = useRef(null);
    const [isValid, setIsValid] = useState({});
    const [validationTriggered, setValidationTriggered] = useState(false);
    const [invalidFields, setInvalidFields] = useState({});
    const [currentDate, setCurrentDate] = useState('');
    const maxLength = 1000;

    const initialFormData = {
        datasetFileIdentifier: '',
        datasetTitle: '',
        datasetReferenceDate: '',
        datasetLanguage: 'eng',
        datasetAbstract: '',
        datasetTopicCategory: 'biota',
        datasetPurpose: 'base',
        updateNumber: '',
        navwarnpreambleId: '',
        agencyResponsibleForProduction: 'CCG',
        countryName: 'Canada',
        nameOfSeries: 'NAVAREA',
        warningIdentifier: '',
        warningNumber: '',
        warningType: 'Local Navigational Warning',
        year: String(new Date().getFullYear()),
        generalAreaLanguage: '',
        generalAreaName: '',
        locationNameLanguage: '',
        locationName: [],
        chartNumber: [],
        editionDate: '',
        language: '',
        publicationAffected: '',
        titleLanguage: '',
        title: '',
        publicationDate: '',
        cancellationDate: '',
        navwarnTypeGeneral: 'Aids to Navigation Changes',
        intService: 'true',
        header: '',
        navwarnpartId: '',
        dateStart: '',
        informationLanguage: '',
        information: '',
        navwarnTypeDetails: 'Acoustic Recorder',
        geometryId: '',
        srsName: '',
        srsDimension: '',
        coordinates: '',
        geometryType: '',

        navWarnCategory: 'Piracy or Robbery',
        localityName: [],
        referenceMessageId: '',
        referenceCategory: '',
    };

    const [formData, setFormData] = useState(initialFormData);
    const [isReadOnly, setIsReadOnly] = useState(false);

    // Function to reset the form data
    useEffect(() => {
        if (Object.keys(s124formData).length === 0 && !s124edit) {
            setFormData(initialFormData);
            stopDrawAction();
            setPointButtonActive(false);
            setLineButtonActive(false);
            setPolygonButtonActive(false);
            setErrors({});
            setIsValid({});
            setInvalidFields({});
        }
    }, [s124formData]);

    useEffect(() => {
        const today = new Date();
        const formattedDate =
            ('0' + today.getDate()).slice(-2) + '-' +
            ('0' + (today.getMonth() + 1)).slice(-2) + '-' +
            today.getFullYear();

        setCurrentDate(formattedDate);
    }, []);


    /** done by lithil start **/

    const [s124NavWarninglist, setS124NavWarninglist] = useState([]);
    const [s124NavWarnTypeDetails, setS124NavWarnTypeDetails] = useState([]);
    const [s124NavWarnTypeGeneralList, setS124NavWarnTypeGeneralList] = useState([]);
    const [s124NavWarnCountryList, setS124NavWarnCountryList] = useState([]);
    const [s124NavWarnAgencyResponsibleList, setS124NavWarnAgencyResponsibleList] = useState([]);
    const [s124NavWarnCategory, setS124NavWarnCategory] = useState([]);
    const [s124NavWarnDatasetTopicCategory, setS124NavWarnDatasetTopicCategory] = useState([]);
    const [s124NavWarnDatasetPurpose, setS124NavWarnDatasetPurpose] = useState([]);

    const getNavWarningsInitialData = async () => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.navWarning_Enums}`);
            if (apiResponse?.data) {
                const apiResponseData = apiResponse.data;
                setS124NavWarninglist(apiResponseData['warningType'] || warning_Type);
                setS124NavWarnTypeGeneralList(apiResponseData['navwarnTypeGeneral'] || navwarn_TypeGeneral);
                setS124NavWarnTypeDetails(apiResponseData['navwarnTypeDetails'] || NavWar_Type_Details);
                setS124NavWarnAgencyResponsibleList(apiResponseData['agencyResponsibleForProduction'] || agency_Responsible_For_Production);
                setS124NavWarnCountryList(apiResponseData['countryName'] || country_List);
                setS124NavWarnCategory(apiResponseData['category']);
                setS124NavWarnDatasetTopicCategory(apiResponseData['datasetTopicCategory']);
                setS124NavWarnDatasetPurpose(apiResponseData['datasetPurpose'])
            }
        } catch (error) {
            console.log('Error while fetching nav warning details', error);
        }
    }

    useEffect(() => {
        getNavWarningsInitialData();
    }, [])

    const getS124FilterInitialValues = async () => {
        await getWarnings();
        await getMessageTypes();
        await getWarningNumbers();
        await getYears();
        updateS124V2activeKey('0');
        updateSelectedOption('All in-force warnings');
    }

    /**end**/

    useEffect(() => {
        if (typeof onResetFormData === 'function' && !s124edit) {

            onResetFormData(() => setFormData(initialFormData));
        }
    }, [onResetFormData, s124edit]);

    useEffect(() => {
        if (s124edit) {
            getFormData();
        }
    }, [s124edit]);

    useEffect(() => {
        if (!s124edit) {
            getWarningNumber();
        }
    }, [s124edit]);

    const getWarningNumber = async () => {
        try {

            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.S124NavWarnNextWarningnumber}`);
            if (apiResponse?.data) {
                const nextWarningNumber = apiResponse.data;
                setFormData(prevState => {
                    const updatedFormData = {
                        ...prevState,
                        warningNumber: nextWarningNumber,
                        datasetFileIdentifier: `NW_${nextWarningNumber}_${new Date().getFullYear()}`,
                        navwarnpreambleId: `NW_${nextWarningNumber}_${new Date().getFullYear()}.00`,
                        navwarnpartId: `NW_${nextWarningNumber}_${new Date().getFullYear()}.00.01`,
                        geometryId: `NW_${nextWarningNumber}_${new Date().getFullYear()}.00.01`
                    };
                    setIsReadOnly(true);
                    return updatedFormData;
                });
            }
        } catch (error) {
            console.log('Error while fetching S124 nav warning number', error);
        }
    }

    const getFormData = () => {
        const dataset_file_identifier = featureInfoRecords[0]?.dataset_file_identifier;
        axios.get(`${S124NavigationalwarningsAPIs.getS124NavWarnDetails}/${dataset_file_identifier}`)
            .then(response => {
                if (response.data === 'No active warning found with the ID') {
                    toast.warning(response.data);
                } else {
                    const overLayObj = response.data;

                    setFormData((prevData) => ({
                        ...prevData,
                        ...overLayObj[S124_KEYS.DATASET],
                        ...overLayObj[S124_KEYS.NAVWARN_PREAMBLE],
                        ...overLayObj[S124_KEYS.NAVWARN_PART],
                        ...overLayObj[S124_KEYS.GEOMETRY],
                        ...overLayObj[S124_KEYS.REFERENCE]
                    }));

                    const chartNumberArray = overLayObj[S124_KEYS.NAVWARN_PREAMBLE].chartNumber
                        .flatMap(item => item.split(','))
                        .map(item => item.trim())
                        .filter(item => item !== '');

                    setFormData(prevState => ({
                        ...prevState,
                        chartNumber: chartNumberArray.join(', ')
                    }));

                    // Reset all button states
                    setLineButtonActive(false);
                    setPolygonButtonActive(false);
                    setPointButtonActive(false);
                    setErrors({});
                    // Set active state based on geometry type
                    switch (overLayObj[S124_KEYS.GEOMETRY].geometryType) {
                        case 'Line':
                            setLineButtonActive(true);
                            break;
                        case 'Polygon':
                            setPolygonButtonActive(true);
                            break;
                        case 'Point':
                            setPointButtonActive(true);
                            break;
                        default:
                            break;
                    }
                }
            })
            .catch(error => {
                console.error('There was an error!', error);
            });
    }

    const handleInputChange = (e) => {
        const { id, value } = e.target;

        if (id === "datasetReferenceDate" || id === 'editionDate' || id === 'dateStart') {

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

        const step = currentStep;
        let newInvalidFields = {};
        const allStepsValidations = {
            1: {
                'datasetFileIdentifier': null,
                'datasetTitle': /^[a-zA-Z!@#$%^&*()_\+\-=\[\]{};':"\\|,.<>\/?\s]{1,255}$/,
                'datasetReferenceDate': /^\d{4}-\d{2}-\d{2}$/,
                'datasetLanguage': /^.+$/,
                'datasetAbstract': /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]{1,255}$/,
                'updateNumber': /^\d+$/
            },
            2: {
                'navwarnpreambleId': null,
                'agencyResponsibleForProduction': /^.+$/,
                'countryName': /^.+$/,
                'nameOfSeries': /^.+$/,
                'warningIdentifier': null,
                'warningNumber': /^\d+$/,
                'warningType': /^.+$/,
                'year': /^.+$/,
                'generalAreaName': null,
                'chartNumber': null,
                'editionDate': /^\d{4}-\d{2}-\d{2}$/,
                'publicationAffected': /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?\s\n]{1,1000}$/,
                'title': /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?\s\n]{1,1000}$/,
                'publicationDate': /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/,
                'navwarnTypeGeneral': /^.+$/,
                'intService': /^.+$/
            },
            3: {
                'navwarnpartId': null,
                'dateStart': /^\d{4}-\d{2}-\d{2}$/,
                'information': /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?\s]+$/,
                'navwarnTypeDetails': /^.+$/,
                'geometryId': null,
                'coordinates': null
            }
        };

        const pattern = allStepsValidations[step][field];
        let isValid = true;
        let error = '';

        // Validation rules
        if (!value) {
            isValid = false;
            error = `${field} is required`;

        } else if (field !== 'coordinates' && pattern && !pattern.test(value)) {
            isValid = false;
            error = `${field} is invalid`;
            newInvalidFields[field] = true;
        }

        // Update state with validation results
        setErrors(prevErrors => ({
            ...prevErrors,
            [field]: error
        }));

        setIsValid(prevValidFlags => ({
            ...prevValidFlags,
            [field]: isValid
        }));
        setInvalidFields(prevInvalidFields => {
            const newInvalidFields = { ...prevInvalidFields };
            if (isValid) {
                delete newInvalidFields[field];
            } else {
                newInvalidFields[field] = true;
            }
            return newInvalidFields;
        });
    };

    const handleDateTimeChange = (e) => {
        const { id, value } = e.target;
        const updatedValue = value + 'Z';
        setFormData(prevState => ({
            ...prevState,
            [id]: updatedValue
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            [id]: ''
        }));
    };

    const formatDateTime = (dateTime) => {
        if (!dateTime) return '';
        const formattedDateTime = dateTime.replace('Z', '').slice(0, 19);
        return formattedDateTime;
    };

    const validateForm = (currentStep) => {
        let formIsValid = true;
        let newErrors = {};
        let newValidFlags = {};
        let newInvalidFields = {};

        const allStepsValidations = {
            1: {
                'datasetFileIdentifier': null,
                'datasetTitle': /^[a-zA-Z!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]{1,255}$/,
                'datasetReferenceDate': /^\d{4}-\d{2}-\d{2}$/,
                'datasetLanguage': /^.+$/,
                'datasetAbstract': /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]{1,255}$/,
                'updateNumber': /^\d+$/
            },
            2: {
                'navwarnpreambleId': null,
                'agencyResponsibleForProduction': /^.+$/,
                'countryName': /^.+$/,
                'nameOfSeries': /^.+$/,
                'warningIdentifier': null,
                'warningNumber': /^\d+$/,
                'warningType': /^.+$/,
                'year': /^.+$/,
                'generalAreaName': null,
                'chartNumber': null,
                'editionDate': /^\d{4}-\d{2}-\d{2}$/,
                'publicationAffected': /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?\s]{1,1000}$/,
                'title': /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?\s]{1,1000}$/,
                'publicationDate': /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/,
                'navwarnTypeGeneral': /^.+$/,
                'intService': /^.+$/
            },
            3: {
                'navwarnpartId': null,
                'dateStart': /^\d{4}-\d{2}-\d{2}$/,
                'information': /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?\s]+$/,
                'navwarnTypeDetails': /^.+$/,
                'geometryId': null,
                'coordinates': null
            }
        };

        for (let step = 1; step <= currentStep; step++) {
            if (allStepsValidations[step]) {
                for (let field in allStepsValidations[step]) {
                    const value = formData[field];
                    const pattern = allStepsValidations[step][field];

                    if (!value) {
                        formIsValid = false;
                        newErrors[field] = `${field} is required`;
                        newValidFlags[field] = false;

                    } else if (field !== 'coordinates' && pattern && !pattern.test(value)) {
                        formIsValid = false;
                        newErrors[field] = `${field} is invalid`;
                        newValidFlags[field] = false;
                        newInvalidFields[field] = true;
                    } else {
                        newValidFlags[field] = true;
                    }
                }
            } else {
                formIsValid = false;
                newErrors.general = 'Invalid step';
            }
        }

        setErrors(newErrors);
        setIsValid(newValidFlags);
        setInvalidFields(newInvalidFields);
        return formIsValid;
    };

    const nextStep = () => {
        const isStepValid = validateForm(currentStep);
        if (isStepValid && currentStep < totalSteps) {
            setCurrentStep((prevStep) => {
                const nextStep = prevStep + 1;
                return nextStep;
            });
        }
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleStepClick = (step) => {
        setCurrentStep(step);
        scrollToStep(step);
    };

    const scrollToStep = (step) => {
        const stepRefs = [null, step1Ref, step2Ref, step3Ref];
        if (stepRefs[step] && stepRefs[step].current) {
            stepRefs[step].current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const validateAllSteps = () => {
        let allValid = true;
        for (let step = 1; step <= totalSteps; step++) {
            const isStepValid = validateForm(step);
            if (!isStepValid) {
                allValid = false;
            }
        }
        return allValid;
    };

    const handleClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        const fileExtension = file.name.split('.').pop().toLowerCase();

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;

            switch (fileExtension) {
                case 'yaml':
                case 'yml':
                    handleYamlFile(content);
                    break;
                case 'json':
                    handleJsonFile(content);
                    break;
                case 'gml':
                    handleGmlFile(content);
                    break;
                default:
                    console.error('Unsupported file type:', fileExtension);
            }
        };
        event.target.value = null;
        setFormData(initialFormData);
        reader.readAsText(file);
    };

    const handleYamlFile = (content) => {
        try {
            const jsonObj = yaml.load(content);
            if (s124edit) {
                setIsReadOnly(false);
            } else {
                const dataset = jsonObj[S124_KEYS.DATASET];
                const navWarnPreamble = jsonObj[S124_KEYS.NAVWARN_PREAMBLE];
                const navwarnPart = jsonObj[S124_KEYS.NAVWARN_PART];

                if (!dataset || !navWarnPreamble || !navwarnPart) {
                    toast.info('Invalid Ymal,Please upload a valid file.');
                    return;
                }

                setJsonObject(jsonObj);
                if (jsonObj[S124_KEYS.DATASET]?.datasetFileIdentifier?.endsWith('.XML')) {
                    delete jsonObj[S124_KEYS.DATASET]?.datasetFileIdentifier;
                    delete jsonObj[S124_KEYS.NAVWARN_PART]?.navwarnpartId;
                    delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.navwarnpreambleId;
                    delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.year;
                    delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.agencyResponsibleForProduction;
                    delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.warningNumber;
                    delete jsonObj[S124_KEYS.GEOMETRY]?.geometryId;
                    getWarningNumber();
                    updateFormData(jsonObj);
                    setIsReadOnly(true);
                    updateS124listvalue(false);
                } else {
                    updateFormData(jsonObj);
                    setIsReadOnly(true);
                    updateS124listvalue(false);
                }
            }
        } catch (e) {
            console.error('Error parsing YAML:', e);
        }
    };

    const handleJsonFile = (content) => {
        try {
            const jsonObj = JSON.parse(content);
            delete jsonObj[S124_KEYS.DATASET]?.datasetFileIdentifier;
            delete jsonObj[S124_KEYS.NAVWARN_PART]?.navwarnpartId;
            delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.navwarnpreambleId;
            delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.year;
            delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.agencyResponsibleForProduction;
            delete jsonObj[S124_KEYS.NAVWARN_PREAMBLE]?.warningNumber;
            delete jsonObj[S124_KEYS.GEOMETRY]?.geometryId;

            if (s124edit) {
                setIsReadOnly(false);
            } else {
                getWarningNumber();
                setJsonObject(jsonObj);
                updateFormData(jsonObj);
                setIsReadOnly(true);
                updateS124listvalue(false);
            }
        } catch (e) {
            console.error('Error parsing JSON:', e);
        }
    };

    const handleGmlFile = (content) => {

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(content, "application/xml");
        const dataset = xmlDoc.getElementsByTagName(S124_KEYS.DATASET)[0];
        const navWarnPreamble = xmlDoc.getElementsByTagName(S124_KEYS.NAVWARN_PREAMBLE)[0];
        const navwarnPart = xmlDoc.getElementsByTagName(S124_KEYS.NAVWARN_PART)[0];

        if (!dataset || !navWarnPreamble || !navwarnPart) {
            toast.info("Invalid GML, please upload a valid file.");
            return;
        }

        const datasetIdentification = xmlDoc.getElementsByTagName(S100_KEYS.DATASET_IDENTIFICATION)[0];
        const datasetFileIdentifier = datasetIdentification.getElementsByTagName(S100_KEYS.DATASET_FILE_IDENTIFIER)[0]?.textContent || '';
        const datasetTitle = datasetIdentification.getElementsByTagName(S100_KEYS.DATASET_TITLE)[0]?.textContent || '';
        const datasetReferenceDate = datasetIdentification.getElementsByTagName(S100_KEYS.DATASET_REFERENCE_DATE)[0]?.textContent || '';
        const datasetLanguage = datasetIdentification.getElementsByTagName(S100_KEYS.DATASET_LANGUAGE)[0]?.textContent || 'eng';
        const datasetAbstract = datasetIdentification.getElementsByTagName(S100_KEYS.DATASET_ABSTRACT)[0]?.textContent || '';
        const datasetTopicCategory = datasetIdentification.getElementsByTagName(S100_KEYS.DATASET_TOPIC_CATEGORY)[0]?.textContent || '';
        const datasetPurpose = datasetIdentification.getElementsByTagName(S100_KEYS.DATASET_PURPOSE)[0]?.textContent || '';
        const updateNumber = datasetIdentification.getElementsByTagName(S100_KEYS.UPDATE_NUMBER)[0]?.textContent || '';

        const navwarnpreambleId = navWarnPreamble.getAttribute("gml:id");

        const messageSeriesIdentifier = navWarnPreamble.getElementsByTagName(S124_KEYS.MESSAGE_SERIES_IDENTIFIER)[0];
        const agencyResponsibleForProduction = messageSeriesIdentifier?.getElementsByTagName(S124_KEYS.AGENCY_RESPONSIBLE_FOR_PRODUCTION)[0]?.textContent || '';
        const countryName = messageSeriesIdentifier?.getElementsByTagName(S124_KEYS.COUNTRY_NAME)[0]?.textContent || '';
        const nameOfSeries = messageSeriesIdentifier?.getElementsByTagName(S124_KEYS.NAME_OF_SERIES)[0]?.textContent || '';
        const warningIdentifier = messageSeriesIdentifier?.getElementsByTagName(S124_KEYS.WARNING_IDENTIFIER)[0]?.textContent || '';
        const warningNumber = messageSeriesIdentifier?.getElementsByTagName(S124_KEYS.WARNING_NUMBER)[0]?.textContent || '';
        const warningType = messageSeriesIdentifier?.getElementsByTagName(S124_KEYS.WARNING_TYPE)[0]?.textContent || '';
        const year = messageSeriesIdentifier?.getElementsByTagName(S124_KEYS.YEAR)[0]?.textContent || '';
        const localityElement = navWarnPreamble.getElementsByTagName(S124_KEYS.LOCALITY)[0];
        const localityTextElement = localityElement?.getElementsByTagName(S124_KEYS.LOCALITY_TEXT)[0];

        const locationdata = localityTextElement?.textContent || '';
        const locationName = locationdata.split(',').map(name => name.trim());

        const publicationAffected = navWarnPreamble.getElementsByTagName(S124_KEYS.PUBLICATION_AFFECTED)[0]?.textContent || '';
        const title = navWarnPreamble.getElementsByTagName(S124_KEYS.NAVWARN_TITLE)[0]?.getElementsByTagName(S124_KEYS.LOCALITY_TEXT)[0]?.textContent;
        const generalArea = navWarnPreamble.getElementsByTagName(S124_KEYS.GENERAL_AREA)[0];
        const locationNameText = generalArea?.getElementsByTagName(S124_KEYS.LOCATION_NAME)[0];
        const generalAreaName = locationNameText ? locationNameText.getElementsByTagName(S124_KEYS.GENERAL_AREA_NAME)[0]?.textContent || '' : '';

        const chartNumbers = Array.from(navWarnPreamble.getElementsByTagName(S124_KEYS.CHART_AFFECTED));
        const chartNumber = chartNumbers.map(chart => chart.getElementsByTagName(S124_KEYS.CHART_NUMBER)[0]?.textContent || '');

        const chartAffected = navWarnPreamble.getElementsByTagName(S124_KEYS.CHART_AFFECTED)[0];
        const editionDate = chartAffected?.getElementsByTagName(S124_KEYS.EDITION_DATE)[0]?.textContent || '';

        const cancellationDate = navWarnPreamble.getElementsByTagName(S124_KEYS.CANCELLATION_DATE)[0]?.textContent || '';
        const navwarnTypeGeneral = navWarnPreamble.getElementsByTagName(S124_KEYS.NAVWARN_TYPE_GENERAL)[0]?.textContent || '';
        const publicationDate = navWarnPreamble.getElementsByTagName(S124_KEYS.PUBLICATION_DATE)[0]?.textContent || '';

        // Update navwarnpartId
        const navwarnpartId = navwarnPart.getAttribute("gml:id") || '';

        const dateStartElement = navwarnPart.getElementsByTagName(S124_KEYS.FIXED_DATE_RANGE)[0]
            ?.getElementsByTagName(S124_KEYS.DATE_START)[0]
            ?.getElementsByTagName(S124_KEYS.DATE)[0];
        const dateStart = dateStartElement ? dateStartElement.textContent : '';

        const navwarnTypeDetailsElement = navwarnPart.getElementsByTagName(S124_KEYS.NAVWARN_TYPE_DETAILS)[0];
        const navwarnTypeDetails = navwarnTypeDetailsElement ? navwarnTypeDetailsElement.textContent : '';

        const infoLanguageElement = navwarnPart.getElementsByTagName(S124_KEYS.INFORMATION)[0]
            ?.getElementsByTagName(S124_KEYS.INFORMATION_LANGUAGE)[0];
        const informationLanguage = infoLanguageElement ? infoLanguageElement.textContent : '';

        const infoTextElement = navwarnPart.getElementsByTagName(S124_KEYS.INFORMATION)[0]
            ?.getElementsByTagName(S124_KEYS.INFORMATION_TEXT)[0];
        const information = infoTextElement ? infoTextElement.textContent : '';

        // Extract geometry
        const geometry = navwarnPart.getElementsByTagName(S124_KEYS.GEOMETRY)[0];
        let geometryId = '';
        let geometryType = '';
        let coordinates = '';

        if (geometry) {

            const pointProperty = geometry.getElementsByTagName(S100_KEYS.GEOMETRY_POINT_PROPERTY)[0];
            const surfaceProperty = geometry.getElementsByTagName(S100_KEYS.GEOMETRY_SURFACE_PROPERTY)[0];
            const curveProperty = geometry.getElementsByTagName(S100_KEYS.GEOMETRY_CURVE_PROPERTY)[0];

            if (pointProperty) {
                const pointElement = pointProperty.getElementsByTagName('S100:Point')[0];
                if (pointElement) {
                    geometryType = 'Point';
                    geometryId = pointElement.getAttribute('gml:id') || '';
                    coordinates = pointElement.getElementsByTagName('gml:pos')[0]?.textContent || '';
                }
            } else if (surfaceProperty) {
                const surfaceElement = surfaceProperty.getElementsByTagName(S100_KEYS.SURFACE)[0];
                if (surfaceElement) {
                    geometryType = 'Polygon';
                    geometryId = surfaceElement.getAttribute('gml:id') || '';
                    coordinates = surfaceElement.getElementsByTagName('gml:posList')[0]?.textContent || '';
                }
            } else if (curveProperty) {
                const curveElement = curveProperty.getElementsByTagName(S100_KEYS.CURVE)[0];
                if (curveElement) {
                    geometryType = 'Line';
                    geometryId = curveElement.getAttribute('gml:id') || '';
                    coordinates = curveElement.getElementsByTagName('gml:posList')[0]?.textContent || '';
                }
            }
        }

        setFormData((prevData) => ({
            ...prevData,
            datasetFileIdentifier,
            datasetTitle,
            datasetReferenceDate,
            datasetLanguage,
            datasetAbstract,
            datasetTopicCategory,
            datasetPurpose,
            updateNumber,
            navwarnpreambleId,
            agencyResponsibleForProduction,
            nameOfSeries,
            warningType,
            countryName,
            warningIdentifier,
            warningNumber,
            generalAreaName,
            year,
            editionDate,
            locationName,
            chartNumber,
            publicationAffected,
            title,
            cancellationDate,
            navwarnTypeGeneral,
            publicationDate,
            navwarnpartId,
            dateStart,
            informationLanguage,
            information,
            navwarnTypeDetails,
            geometryId: geometryId || prevData.geometryId,
            geometryType: geometryType || prevData.geometryType,
            coordinates: coordinates || prevData.coordinates,
        }));
    };

    const updateFormData = (jsonObj) => {
        setFormData((prevData) => ({
            ...prevData,
            ...jsonObj[S124_KEYS.DATASET],
            ...jsonObj[S124_KEYS.NAVWARN_PREAMBLE],
            ...jsonObj[S124_KEYS.NAVWARN_PART],
            ...jsonObj[S124_KEYS.GEOMETRY]
        }));
        setErrors({});
    };


    const handleDrawLine = (selecteddrawtype) => {
        setLineButtonActive(true);
        setPolygonButtonActive(false);
        setPointButtonActive(false);
        selectGeometryFeature('LineString',
            {
                color: 'rgba(0, 0, 255, 0.3)',
                // Blue color for vector layer fill
            },
            {
                color: 'rgba(0, 0, 0, 1)',
                // Black stroke color for vector layer
                width: 2,
            }
        );
        setFormData(prevFormData => ({
            ...prevFormData,
            geometryType: selecteddrawtype
        }));
    };

    const handleDrawPolygon = (selecteddrawtype) => {

        setLineButtonActive(false);
        setPolygonButtonActive(true);
        setPointButtonActive(false);

        selectGeometryFeature('Polygon',
            {
                color: 'rgba(14, 183, 142, 0.3)',
                // Green color for vector layer fill
            },
            {
                color: 'rgba(0, 0, 0, 0.7)',
                // Black stroke color for vector layer
                width: 3,
            }
        );
        setFormData(prevFormData => ({
            ...prevFormData,
            geometryType: selecteddrawtype
        }));
    };

    const handleDrawPoint = (selecteddrawtype) => {

        setLineButtonActive(false);
        setPolygonButtonActive(false);
        setPointButtonActive(true);

        selectGeometryFeature('Point',
            {
                color: 'rgba(255, 0, 0, 0.1)',
                // Red color for vector layer fill
            },
            {
                color: 'rgba(0, 0, 0, 1)',
                // Black stroke color for vector layer
                width: 3,
            }
        );
        setFormData(prevFormData => ({
            ...prevFormData,
            geometryType: selecteddrawtype
        }));
    };

    const selectGeometryFeature = (drawType, vectorFillStyle, vectorStrokeStyle) => {
        stopDrawAction();
        unregisterFeatureInfoClickHandlers("other", olMap);
        const { drawLayer, drawInteraction, vectorLayer, sourceProjection, destinationProjection } =
            initializeDrawAndVectorLayers(drawType, vectorFillStyle, vectorStrokeStyle);


        olMap.addLayer(drawLayer);
        olMap.addInteraction(drawInteraction);

        drawInteraction.on('drawstart', function () {
            olMap.getViewport();
        });

        drawInteraction.on('drawend', event => {
            const feature = event.feature;

            const drawGeometry = feature.getGeometry();
            const drawGeometryEPSG4326 = drawGeometry.clone().transform(destinationProjection, sourceProjection);

            const coordinates = drawGeometryEPSG4326.getFlatCoordinates();
            const swappedCoordinates = [];
            for (let i = 0; i < coordinates.length; i += 2) {
                swappedCoordinates.push(coordinates[i], coordinates[i + 1]); // Keep longitude and latitude as is
            }
            const formattedCoordinates = swappedCoordinates.join(' ');


            setFormData(prevState => ({
                ...prevState,
                coordinates: formattedCoordinates
            }));
            setErrors(prevErrors => {
                const updatedErrors = { ...prevErrors };
                delete updatedErrors.coordinates;
                return updatedErrors;
            });
            vectorLayer.getSource().addFeature(feature);
            olMap.addLayer(vectorLayer);
            olMap.removeInteraction(drawInteraction);
            registerFeatureInfoClickHandler('click', onGeometryDisbledClick, olMap);

        });
    };

    const handleCloseModal = () => {
        setShowModal(false);
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        var IntChatNumbers = [];
        if (Array.isArray(formData.chartNumber)) {
            const flatChartNumbers = formData.chartNumber.flat();
            IntChatNumbers.push(...flatChartNumbers);
        } else if (formData.chartNumber) {
            IntChatNumbers.push(formData.chartNumber);
        }

        let locationNameArray = Array.isArray(formData.locationName) ? formData.locationName : [formData.locationName];

        if (validateAllSteps()) {

            const newUpdatedJsonObject = {
                "S124:Dataset": {
                    "datasetFileIdentifier": formData.datasetFileIdentifier || '',
                    "datasetTitle": formData.datasetTitle || '',
                    "datasetReferenceDate": formData.datasetReferenceDate || '',
                    "datasetLanguage": formData.datasetLanguage || '',
                    "datasetAbstract": formData.datasetAbstract || '',
                    "datasetTopicCategory": formData.datasetTopicCategory || '',
                    "datasetPurpose": formData.datasetPurpose || '',
                    "updateNumber": formData.updateNumber || '',
                },
                "S124:NavwarnPreamble": {
                    "navwarnpreambleId": formData.navwarnpreambleId || '',
                    "agencyResponsibleForProduction": formData.agencyResponsibleForProduction || '',
                    "countryName": formData.countryName || '',
                    "nameOfSeries": formData.nameOfSeries || '',
                    "warningIdentifier": formData.warningIdentifier || '',
                    "warningNumber": formData.warningNumber || '',
                    "warningType": formData.warningType || '',
                    "year": formData.year || '',
                    "generalAreaLanguage": formData.datasetLanguage || '',
                    "generalAreaName": formData.generalAreaName || '',
                    "locationNameLanguage": formData.datasetLanguage || '',
                    "locationName": locationNameArray || [],
                    "chartNumber": IntChatNumbers || '',
                    "editionDate": formData.editionDate || '',
                    "language": formData.language || '',
                    "publicationAffected": formData.publicationAffected || '',
                    "titleLanguage": formData.datasetLanguage || '',
                    "title": formData.title || '',
                    "publicationDate": formData.publicationDate || '',
                    "cancellationDate": formData.cancellationDate || '',
                    "navwarnTypeGeneral": formData.navwarnTypeGeneral || '',
                    "navWarnCategory": formData.navWarnCategory || '',
                    "intService": formData.intService || '',
                    "localityName": locationNameArray || []
                },
                "S124:NavwarnPart": {
                    "header": formData.header || '',
                    "navwarnpartId": formData.navwarnpartId || '',
                    "dateStart": formData.dateStart || '',
                    "informationLanguage": formData.datasetLanguage || '',
                    "information": formData.information || '',
                    "navwarnTypeDetails": formData.navwarnTypeDetails || '',
                },
                "S124:Reference": {
                    "referenceMessageId": formData.referenceMessageId || '',
                    "referenceCategory": formData.referenceCategory || '',
                    "messagesOnHold": formData.referenceMessageId ? 'Yes' : 'No'
                },
                "S124:geometry": {
                    "geometryId": formData.geometryId || '',
                    "srsName": 'urn:ogc:def:crs:EPSG::4326',
                    "srsDimension": '2',
                    "coordinates": formData.coordinates || '',
                    "geometryType": formData.geometryType || ''
                }
            };

            if (formData.referenceMessageId == '') {
                delete newUpdatedJsonObject['S124:Reference'];
            }

            setUpdatedJsonObject(newUpdatedJsonObject);

            if (s124edit == false) {
                axios.post(`${S124NavigationalwarningsAPIs.createS124NavigationalWarning}`, newUpdatedJsonObject)
                    .then(response => {

                        if (response.data === 'Navigational warning created successfully') {
                            toast.success(response.data);
                            setFormData(initialFormData);
                            setErrors({});
                            setIsValid({});
                            setIsReadOnly(false);
                            setCurrentStep(1);
                            clearVectorSource();
                            updateS124listvalue(false);
                            getWarningNumber();
                            setTimeout(async () => {
                                const res = await axios.get(`${S124NavigationalwarningsAPIs.getS124NavWarnDetails}/${formData.datasetFileIdentifier}`);
                                if (res.status === 200) {
                                    getS124FilterInitialValues();
                                    refreshS124NavWarnMap();
                                    const geometryObj = res.data['S124:geometry'];
                                    goToExtend(geometryObj);
                                }
                            }, 50);
                        } else if (response.data === 'This navigational warning already existed') {
                            toast.warn(response.data);
                            setFormData(initialFormData);
                            getWarningNumber();
                            updateS124edit(false);
                            setErrors({});
                            setIsValid({});
                            setIsReadOnly(false);
                            setCurrentStep(1);
                        } else {
                            toast.warning(response.data);
                        }
                    })
                    .catch(error => {
                        toast.error('Navigational warning creation failed due to network error, Please try after some time..');
                    });
            }
            else {
                setShowModal(true);
            }

        } else {
            toast.warn('Unable to save the navigational warning due to some issues in the data. Please check and rectify.');
        }
    };

    function cleanArray(arr) {
        return arr.filter(value => value !== undefined && value !== null && value !== '' && value !== 0 && value !== " ");
    }

    const goToExtend = (data) => {
        const geometry = data;
        var coordinates;
        var myGeometry;
        const coordinateArray = geometry.coordinates.split(' ').map(Number);
        const cleanedCoordinates = cleanArray(coordinateArray);

        if (geometry.geometryType === 'Line') {
            const coordinatesArr = [];
            for (let i = 0; i < cleanedCoordinates.length; i += 2) {
                coordinatesArr.push([cleanedCoordinates[i], cleanedCoordinates[i + 1]]);
            }
            const nestedCoordinates = coordinatesArr.filter(
                (coord) => coord.every((val) => val !== 0)
            );
            coordinates = nestedCoordinates;
            myGeometry = 'LineString';

        } else if (geometry.geometryType === 'Polygon') {
            const ringCoordinates = [];
            for (let i = 0; i < cleanedCoordinates.length; i += 2) {
                ringCoordinates.push([cleanedCoordinates[i], cleanedCoordinates[i + 1]]);
            }

            if (ringCoordinates.length > 0) {
                if (!ringCoordinates[0].every((val, idx) => val === ringCoordinates[ringCoordinates.length - 1][idx])) {
                    ringCoordinates.push(ringCoordinates[0]);
                }
            }
            coordinates = [ringCoordinates];
            myGeometry = 'Polygon';
        } else {
            myGeometry = 'Point';
            coordinates = [cleanedCoordinates[0], cleanedCoordinates[1]];
        }

        const geojsonPoint = {
            type: "Feature",
            geometry: {
                type: myGeometry,
                coordinates: coordinates
            },
            properties: geometry
        };

        hightLightSelectedFeature(olMap, geojsonPoint);
    }

    const updates124Navigationalwarning = async () => {

        if (updatedJsonObject) {
            await axios.put(`${S124NavigationalwarningsAPIs.s124NavWarningFormUpdate}/${formData.datasetFileIdentifier}`, updatedJsonObject)
                .then(response => {

                    if (response.data === 'Navigational warning updated sucessfully') {
                        toast.success(response.data);
                        setFormData(initialFormData);
                        updateS124edit(false);
                        setErrors({});
                        setIsValid({});
                        setIsReadOnly(false);
                        setCurrentStep(1);
                        updateS124listvalue(false);
                        setTimeout(async () => {
                            const res = await axios.get(`${S124NavigationalwarningsAPIs.getS124NavWarnDetails}/${formData.datasetFileIdentifier}`);
                            if (res.status === 200) {
                                getS124FilterInitialValues();
                                refreshS124NavWarnMap();
                                const geometryObj = res.data['S124:geometry'];
                                goToExtend(geometryObj);
                            }
                        }, 50);
                    }
                })
                .catch(error => {
                    toast.error('Navigational warning update failed due to network error, Please try after some time.');
                });
        }
    };

    const handlereset = async () => {
        const { datasetFileIdentifier, ...formDataWithoutIdentifier } = initialFormData;
        setFormData(formDataWithoutIdentifier); // Reset form fields
        setErrors({});
        setIsValid({});
        setInvalidFields({});
        setIsReadOnly(false);
        stopDrawAction();
        setPointButtonActive(false);
        setLineButtonActive(false);
        setPolygonButtonActive(false);
        clearVectorSource();
        getWarningNumber();
    };

    const generateYearOptions = () => {
        const startYear = new Date().getFullYear();
        const yearOptions = [];

        yearOptions.push(
            <option key={startYear} value={startYear}>
                {startYear}
            </option>
        );

        return yearOptions;
    };


    const handleKeyDown = (e) => {
        if (e.key === 'e' || e.key === 'E' || e.key === '+' || e.key === '-') {
            e.preventDefault();
        }
    };

    const formatDateTimeLocal = (date) => {
        const d = new Date(date);
        return d.toISOString().slice(0, 16);
    };

    return (
        <div style={{ position: 'relative' }}>

            <Card>
                <CardHeader className='p-1 bg-white'>
                    <ListGroup horizontal className='d-flex justify-content-between'>
                        {["Dataset", "Preamble", "Part"].map((label, index) => (
                            <ListGroupItem
                                key={index}
                                onClick={() => handleStepClick(index + 1)}
                                className={`arrowsteper rounded-0 border-0 py-3 ${index + 1 === currentStep ? "active" : ""}`}
                                style={{ width: '33%' }}
                            >
                                {label}
                            </ListGroupItem>
                        ))}
                    </ListGroup>
                </CardHeader>
                <CardBody className='p-0' style={{ maxHeight: 'calc(100vh - 249px)', height: '100vh', minHeight: '100%', overflow: 'auto', position: 'relative' }}>
                    <Form id="stepperForm">
                        {s124edit && (
                            <div className='text-end px-3 pt-1'><i className='bi bi-x-circle me-1' style={{ cursor: 'pointer' }} title="Cancel Edit" onClick={onEditCancel}></i></div>
                        )}
                        {currentStep === 1 && <div ref={step1Ref}>
                            <div className={`p-3 ${s124edit ? 'pt-1' : ''}`}>
                                <Row>
                                    <Col md className='pe-1' title='Dataset File Identifier'>
                                        <Form.Floating className="mb-3">
                                            <Form.Control
                                                type="text"
                                                placeholder="Dataset File Identifier"
                                                id="datasetFileIdentifier"
                                                value={formData.datasetFileIdentifier}
                                                onChange={handleInputChange}

                                                readOnly={isReadOnly || s124edit}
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
                                            {invalidFields.datasetFileIdentifier && (
                                                <OverlayTrigger
                                                    placement="top"
                                                    overlay={<Tooltip id="tooltip-datasetFileIdentifier">Please enter valid format of data identifier. Ex. "124CAM_0853_23.XML"</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>

                                            )}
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
                                                max={currentDate}
                                                isInvalid={!!errors.datasetReferenceDate}
                                                isValid={isValid.datasetReferenceDate && formData.datasetReferenceDate !== ''}
                                            />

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
                                        <Form.Floating className='mb-3'>
                                            <Form.Select id="datasetLanguage" value={formData.datasetLanguage} onChange={handleInputChange}
                                            >
                                                {dataset_Language.map(option => (<option key={option} value={option} >
                                                    {option}</option>))}
                                            </Form.Select>
                                            <label htmlFor='datasetLanguage'>Dataset Language <span className='text-danger'>*</span></label>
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
                                                    placement="top"
                                                    overlay={<Tooltip id="tooltip-datasetAbstract">Please enter text beyond 255 characters only</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>
                                            )}
                                        </Form.Floating>
                                    </Col>
                                    <Col md className='ps-1' title='Dataset Topic Category'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select id="datasetTopicCategory" value={formData.datasetTopicCategory} onChange={handleInputChange}
                                            >
                                                {s124NavWarnDatasetTopicCategory &&
                                                    s124NavWarnDatasetTopicCategory
                                                        .sort((a, b) => a.localeCompare(b))
                                                        .map((option) => {
                                                            return (
                                                                <option
                                                                    key={option}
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
                                                {s124NavWarnDatasetPurpose &&
                                                    s124NavWarnDatasetPurpose
                                                        .sort((a, b) => a.localeCompare(b))
                                                        .map((option) => {
                                                            return (
                                                                <option
                                                                    key={option}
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
                                                isValid={isValid.updateNumber && formData.updateNumber !== ''}
                                            />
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
                                                    overlay={<Tooltip id="tooltip-datasetPurpose">Please enter a positive number. Number values and non-numeric characters are not allowed.</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>
                                            )}
                                        </Form.Floating>
                                    </Col>
                                </Row>
                            </div>
                        </div>}
                        {currentStep === 2 && <div ref={step2Ref}>
                            <div className={`p-3 ${s124edit ? 'pt-1' : ''}`}>
                                <Row>
                                    <Col md className='pe-1' title='Id'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Id"
                                                id="navwarnpreambleId"
                                                value={formData.navwarnpreambleId}
                                                onChange={handleInputChange}
                                                readOnly={isReadOnly || s124edit}
                                                isInvalid={!!errors.navwarnpreambleId}
                                                isValid={isValid.navwarnpreambleId && formData.navwarnpreambleId !== ''}
                                            />
                                            <label htmlFor="navwarnpreambleId">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Id
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                            {invalidFields.navwarnpreambleId && (
                                                <OverlayTrigger
                                                    placement="top"
                                                    overlay={<Tooltip id="tooltip-navwarnpreambleId">Please enter valid format of navwarnpreambleId. Ex. NW.CA.CCG.P.0883.23.0</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>
                                            )}
                                        </Form.Floating>
                                    </Col>
                                    <Col md className='ps-1' title='Agency Responsible for Production'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select id="agencyResponsibleForProduction" value={formData.agencyResponsibleForProduction} onChange={handleInputChange}
                                            >
                                                {s124NavWarnAgencyResponsibleList &&
                                                    s124NavWarnAgencyResponsibleList
                                                        .sort((a, b) => a.localeCompare(b))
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
                                            <label htmlFor='agencyResponsibleForProduction'>
                                                <Stack direction='horizontal'>
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Agency Responsible for Production
                                                    </label>
                                                    <span className='text-danger'>*</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md className='pe-1' title='Country Name'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select id="countryName" value={formData.countryName} onChange={handleInputChange}
                                            >
                                                {s124NavWarnCountryList &&
                                                    s124NavWarnCountryList
                                                        .sort((a, b) => a.localeCompare(b))
                                                        .map((country) => {
                                                            return (
                                                                <option
                                                                    key={country}
                                                                    value={country}
                                                                >
                                                                    {country}
                                                                </option>
                                                            );
                                                        })
                                                }
                                            </Form.Select>
                                            <label htmlFor='countryName'>Country Name<span className='text-danger'>*</span></label>
                                        </Form.Floating>
                                    </Col>

                                    <Col md className='ps-1' title='Name of Series'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select id="nameOfSeries" value={formData.nameOfSeries} onChange={handleInputChange}
                                            >
                                                {name_Of_Series.map((series) => {
                                                    return (
                                                        <option
                                                            key={series}
                                                            value={series}
                                                        >
                                                            {series}
                                                        </option>
                                                    );
                                                })}
                                            </Form.Select>
                                            <label htmlFor='nameOfSeries'>Name of Series<span className='text-danger'>*</span></label>
                                        </Form.Floating>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md className='pe-1' title='Warning Identifier'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Warning Identifier"
                                                id="warningIdentifier"
                                                value={formData.warningIdentifier}
                                                onChange={handleInputChange}
                                                isInvalid={!!errors.warningIdentifier}
                                                isValid={isValid.warningIdentifier && formData.warningIdentifier !== ''}
                                            />
                                            <label htmlFor="warningIdentifier">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Warning Identifier
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                    <Col md className='ps-1' title='Warning Number'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="number"
                                                placeholder="Warning Number"
                                                id="warningNumber"
                                                value={formData.warningNumber}
                                                onChange={handleInputChange}
                                                readOnly={isReadOnly || s124edit}
                                                onKeyDown={handleKeyDown}
                                                isInvalid={!!errors.warningNumber}
                                                isValid={isValid.warningNumber && formData.warningNumber !== ''}
                                            />
                                            <label htmlFor="warningNumber">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Warning Number
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                            {invalidFields.warningNumber && (
                                                <OverlayTrigger
                                                    placement="top"
                                                    overlay={<Tooltip id="tooltip-warningNumber">invalid data not accepting minus digits</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>
                                            )}
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md className='pe-1' title='Warning Type'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select
                                                aria-label="Default select example"
                                                id="warningType"
                                                value={formData.warningType}
                                                onChange={handleInputChange}
                                            >
                                                {s124NavWarninglist &&
                                                    s124NavWarninglist
                                                        .sort((a, b) => a.localeCompare(b))
                                                        .map((option) => {
                                                            return (
                                                                <option
                                                                    key={option}
                                                                    value={option}
                                                                >
                                                                    {option}
                                                                </option>
                                                            );
                                                        })
                                                }
                                            </Form.Select>
                                            <label htmlFor='warningType'>
                                                Warning Type <span className='text-danger'>*</span>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                    <Col md className='ps-1' title='Year'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select
                                                id="year"
                                                value={formData.year}
                                                onChange={handleInputChange}
                                            >
                                                {generateYearOptions()}
                                            </Form.Select>
                                            <label htmlFor='year'>Year<span className='text-danger'>*</span></label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md className='pe-1' title='General Area Name'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="General Area Name"
                                                id="generalAreaName"
                                                value={formData.generalAreaName}
                                                onChange={handleInputChange}
                                                isInvalid={!!errors.generalAreaName}
                                                isValid={isValid.generalAreaName && formData.generalAreaName !== ''}
                                            />
                                            <label htmlFor="generalAreaName">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        General Area Name
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                    <Col md className='ps-1' title='Locality Name'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Locality Name"
                                                id="locationName"
                                                value={formData.locationName}
                                                onChange={handleInputChange}
                                                isInvalid={!!errors.locationName}
                                                isValid={isValid.locationName && formData.locationName !== ''}
                                            />
                                            <label htmlFor="locationName">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Locality Name
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <h6 className='py-2'>Affected Chart Publications</h6>
                                <Row>
                                    <Col md={6} className='pe-1' title='Chart Number'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Chart Number"
                                                id="chartNumber"
                                                value={formData.chartNumber}
                                                onChange={handleInputChange}
                                                readOnly={s124edit}
                                                isInvalid={!!errors.chartNumber}
                                                isValid={isValid.chartNumber && formData.chartNumber !== ''}
                                            />
                                            <label htmlFor="chartNumber">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Chart Number
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                        {invalidFields.chartNumber && (

                                            <OverlayTrigger
                                                placement="top"
                                                overlay={<Tooltip id="tooltip-chartNumber">invalid data not accepting minus digits</Tooltip>}
                                            >
                                                <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                            </OverlayTrigger>
                                        )}
                                    </Col>

                                    <Col md={6} className='ps-1' title='Edition Date'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="date"
                                                placeholder="Edition Date"
                                                id="editionDate"
                                                value={formData.editionDate}
                                                onChange={handleInputChange}
                                                max={currentDate}  // Ensure currentDate is in YYYY-MM-DD format
                                                isInvalid={!!errors.editionDate}
                                                isValid={isValid.editionDate && formData.editionDate !== ''}
                                            />

                                            <label htmlFor="editionDate">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Edition Date
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md className='pe-1' title='Publication Affected'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Publication Affected"
                                                id="publicationAffected"
                                                value={formData.publicationAffected}
                                                onChange={handleInputChange}
                                                isInvalid={!!errors.publicationAffected}
                                                isValid={isValid.publicationAffected && formData.publicationAffected !== ''}
                                            />
                                            <label htmlFor="publicationAffected">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Publication Affected
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                            {invalidFields.publicationAffected && (

                                                <OverlayTrigger
                                                    placement="top"
                                                    overlay={<Tooltip id="tooltip-publicationAffected">please enter text beyond 1000 characters only</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>
                                            )}
                                        </Form.Floating>
                                    </Col>
                                    <Col md className='ps-1' title='Title'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Title"
                                                id="title"
                                                value={formData.title}
                                                onChange={handleInputChange}
                                                isInvalid={!!errors.title}
                                                isValid={isValid.title && formData.title !== ''}
                                            />
                                            <label htmlFor="title">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Title
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={6} className='pe-1' title='Publication Date'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="datetime-local"
                                                step="2"
                                                placeholder="Publication Date"
                                                id="publicationDate"
                                                value={formatDateTime(formData.publicationDate)}
                                                onChange={handleDateTimeChange}
                                                isInvalid={!!errors.publicationDate}
                                                isValid={isValid.publicationDate && formData.publicationDate !== ''}
                                            />
                                            <label htmlFor="publicationDate">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Publication Date
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                    <Col md={6} className='ps-1' title='Cancellation Date'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="datetime-local"
                                                step="2"
                                                placeholder="Cancellation Date"
                                                id="cancellationDate"
                                                value={formatDateTime(formData.cancellationDate)}
                                                onChange={handleDateTimeChange}
                                                min={formatDateTimeLocal(new Date())}
                                                isInvalid={!!errors.cancellationDate}
                                                isValid={isValid.cancellationDate && formData.cancellationDate !== ''}
                                            />
                                            <label htmlFor="cancellationDate">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Cancellation Date
                                                    </label>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md className='pe-1' title='Nav warn Type General'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select
                                                aria-label="Default select example"
                                                id="navwarnTypeGeneral"
                                                value={formData.navwarnTypeGeneral}
                                                onChange={handleInputChange}
                                            >
                                                {s124NavWarnTypeGeneralList &&
                                                    s124NavWarnTypeGeneralList
                                                        .sort((a, b) => a.localeCompare(b)) // Sort alphabetically
                                                        .map((option) => {
                                                            return (
                                                                <option
                                                                    key={option}
                                                                    value={option}
                                                                >
                                                                    {option}
                                                                </option>
                                                            );
                                                        })
                                                }
                                            </Form.Select>
                                            <label htmlFor='navwarnTypeGeneral'>
                                                <Stack direction='horizontal'>
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>Nav warn Type General</label>
                                                    <span className='text-danger'>*</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>

                                    <Col md className='ps-1' title='Nav warn Category'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select
                                                aria-label="Default select example"
                                                id="navWarnCategory"
                                                value={formData.navWarnCategory}
                                                onChange={handleInputChange}
                                            >
                                                {s124NavWarnCategory &&
                                                    s124NavWarnCategory
                                                        .sort((a, b) => a.localeCompare(b)) // Sort alphabetically
                                                        .map((option) => {
                                                            return (
                                                                <option
                                                                    key={option}
                                                                    value={option}
                                                                >
                                                                    {option}
                                                                </option>
                                                            );
                                                        })
                                                }
                                            </Form.Select>
                                            <label htmlFor='navwarnCategory'>
                                                <Stack direction='horizontal'>
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>Nav warn Category</label>
                                                    <span className='text-danger'>*</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md title='Int Service'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select id="intService" value={formData.intService} onChange={handleInputChange}   >
                                                {int_Service.map(option => (<option key={option} value={option}>
                                                    {option}</option>))}
                                            </Form.Select>
                                            <label htmlFor='intService'>Int Service<span className='text-danger'>*</span></label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                            </div>
                        </div>}
                        {currentStep === 3 && <div ref={step3Ref}>
                            <div className={`p-3 ${s124edit ? 'pt-1' : ''}`}>
                                <Row>
                                    <Col md className='pe-1' title='Header'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control type="text" placeholder="Header" id="header" value={formData.header} onChange={handleInputChange} />
                                            <label htmlFor='header'>Header</label>
                                        </Form.Floating>
                                    </Col>
                                    <Col md className='ps-1' title='Id'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Id"
                                                id="navwarnpartId"
                                                value={formData.navwarnpartId}
                                                onChange={handleInputChange}
                                                readOnly={isReadOnly || s124edit}
                                                isInvalid={!!errors.navwarnpartId}
                                                isValid={isValid.navwarnpartId && formData.navwarnpartId !== ''}
                                            />
                                            <label htmlFor="navwarnpartId">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Id
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                            {invalidFields.navwarnpartId && (
                                                <OverlayTrigger
                                                    placement="top"
                                                    overlay={<Tooltip id="tooltip-navwarnpartId">please enter valid format Ex:urn:mrn:NW.CA.CCG.M.0668.23</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>
                                            )}
                                        </Form.Floating>

                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={6} className='pe-1' title='Fixed Date Range'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="date"
                                                placeholder="Fixed Date Range"
                                                id="dateStart"
                                                value={formData.dateStart}
                                                onChange={handleInputChange}
                                                max={currentDate}  // Ensure currentDate is in YYYY-MM-DD format
                                                isInvalid={!!errors.dateStart}
                                                isValid={isValid.dateStart && formData.dateStart !== ''}
                                            />
                                            <label htmlFor="dateStart">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Fixed Date Range
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                    <Col md title='Navwarn Type Details' className='ps-1'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Select
                                                id="navwarnTypeDetails"
                                                value={formData.navwarnTypeDetails}
                                                onChange={handleInputChange}
                                            >
                                                {s124NavWarnTypeDetails &&
                                                    s124NavWarnTypeDetails
                                                        .sort((a, b) => a.localeCompare(b)) // Sort alphabetically
                                                        .map((option) => {
                                                            return (
                                                                <option
                                                                    key={option}
                                                                    value={option}
                                                                >
                                                                    {option}
                                                                </option>
                                                            );
                                                        })
                                                }
                                            </Form.Select>
                                            <label htmlFor='navwarnTypeDetails'>
                                                Navwarn Type Details <span className='text-danger'>*</span>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md title='Warning Information'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                as="textarea"
                                                placeholder="Text"
                                                id="information"
                                                value={formData.information}
                                                onChange={handleInputChange}
                                                maxLength={maxLength}
                                                rows='4'
                                                cols='40'
                                                style={{ height: 'auto' }}
                                                isInvalid={!!errors.information}
                                                isValid={isValid.information && formData.information !== ''}
                                            />
                                            <label htmlFor="information">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Warning Information
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                        <div className="text-end">
                                            {formData.information.length}/{maxLength}
                                        </div>
                                    </Col>
                                </Row>
                                <h6 className='py-1'>Geometry</h6>
                                <div>
                                    <Stack direction="horizontal" className="mb-3">
                                        <div className="p-0">
                                            <ButtonGroup aria-label="geometryButtonGroup">
                                                <Button variant="outline-secondary" title='Line' id="btn-LineString" onClick={() => handleDrawLine('Line')} active={lineButtonActive || formData.geometryType === 'Line'} disabled={!!s124listvalue}><i className="bi bi-activity"></i></Button>
                                                <Button variant="outline-secondary" style={{ borderRight: '0', borderLeft: '0' }} title='Polygon' id="btn-Polygon" onClick={() => handleDrawPolygon('Polygon')} active={polygonButtonActive || formData.geometryType === 'Polygon'} disabled={!!s124listvalue}> <i className="bi bi-pentagon"></i></Button>
                                                <Button variant="outline-secondary" title='Point' id="btn-Point" onClick={() => handleDrawPoint('Point')} active={pointButtonActive || formData.geometryType === 'Point'} disabled={!!s124listvalue}><i className="bi bi-geo-fill"></i></Button>
                                            </ButtonGroup>
                                        </div>
                                    </Stack>
                                </div>
                                <Row>
                                    <Col md className="pe-1" title='GeometryId'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="GeometryId"
                                                id="geometryId"
                                                value={formData.geometryId}
                                                onChange={handleInputChange}
                                                readOnly={isReadOnly || s124edit}
                                                isInvalid={!!errors.geometryId}
                                                isValid={isValid.geometryId && formData.geometryId !== ''}
                                            />
                                            <label htmlFor="geometryId">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        GeometryId
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                            {invalidFields.geometryId && (
                                                <OverlayTrigger
                                                    placement="top"
                                                    overlay={<Tooltip id="tooltip-geometryId">please enter valid geometryId Ex:urn:mrn:NW.CA.CCG.M.0668.23</Tooltip>}
                                                >
                                                    <i className="bi bi-exclamation-circle text-danger ms-2" style={{ cursor: 'pointer', position: 'absolute', top: '4px', right: '11px' }}></i>
                                                </OverlayTrigger>
                                            )}
                                        </Form.Floating>

                                    </Col>
                                    <Col md className="ps-1" title='Coordinates'>
                                        <Form.Floating className='mb-3'>
                                            <Form.Control
                                                type="text"
                                                placeholder="Coordinates"
                                                id="coordinates"
                                                value={formData.coordinates}
                                                onChange={handleInputChange}
                                                isInvalid={!!errors.coordinates}
                                                isValid={isValid.coordinates && formData.coordinates !== ''}
                                            />
                                            <label htmlFor="coordinates">
                                                <Stack direction="horizontal">
                                                    <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        Coordinates
                                                    </label>
                                                    <span className="text-danger"> *</span>
                                                </Stack>
                                            </label>
                                        </Form.Floating>
                                    </Col>
                                </Row>
                            </div>
                        </div>}
                    </Form>
                </CardBody>
                <CardFooter className='p-1'>
                    <Stack direction="horizontal" gap={1}>
                        <Button variant="outline-secondary" title='Previous' onClick={prevStep} disabled={currentStep === 1} className={`pe-2 ${currentStep === 1 ? 'd-none' : ''}`}>
                            <i className="bi bi-chevron-left"></i>
                        </Button>
                        <Button variant="outline-secondary" title='Next' onClick={nextStep} disabled={currentStep === totalSteps} className={`ms-auto ${currentStep === totalSteps ? 'd-none' : ''}`}>
                            <i className="bi bi-chevron-right"></i>
                        </Button>
                        {currentStep === totalSteps && (
                            <Button
                                variant="outline-secondary"
                                title='Save'
                                className="ms-auto"
                                onClick={(e) => handleSubmit(e, currentStep)}
                            >
                                <i className="bi bi-floppy"></i>
                            </Button>
                        )}
                        <Form.Group>
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                accept=".yaml, .yml, .json, .gml"
                                onChange={handleFileChange}
                            />
                            <Button variant="outline-secondary" onClick={handleClick} disabled={!!s124edit} title='Import YAML/GML/JSON'><i className="bi bi-upload"></i></Button>

                        </Form.Group>
                        <Button variant="outline-secondary" onClick={handlereset} title='Reset' disabled={!!s124edit}><i className="bi bi-arrow-clockwise"></i></Button>
                    </Stack>
                </CardFooter>
            </Card>
            <CustomConfirmModel
                show={showModal} title="S-124 Navigational Warning"
                content={'Are you sure you want to update S-124 Navigational Warning ?'}
                onHide={handleCloseModal} onSaveChanges={() => updates124Navigationalwarning()} />
        </div>
    );
}

export default AdvancedForm;