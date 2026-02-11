import React, { useState, useEffect, useContext, useRef } from 'react';
import { Form, Row, Card, CardBody, Col, Stack, ButtonGroup, Button, CardFooter } from 'react-bootstrap';
import TypeaheadField from './TypeaheadField';
import {
    S124NavWarnFormInitialData, goToExtend, initializeDrawAndVectorLayers, s124NavWarnFormSubmitData, validateForm, convertingtoDMSCoordinates
} from '../Utils';
import { nodeServerUrl, S124NavigationalwarningsAPIs, S124NavWarnGeoserverUrl, S124NavWarningENCLayer, S124NavWarningLocalAreaLayer } from '../../../../../appConfig';
import axios from 'axios';
import {
    navwarn_TypeGeneral, warning_Type, agency_Responsible_For_Production,
} from '../Data/S124NavWarningsStaticData';
import { OLMapContext } from '../../../../../Contexts/OlMapContext';
import { useUtility } from '../../../../../Contexts/UtilityContext';
import { toast } from 'react-toastify';
import CustomConfirmModel from '../../../../Reusable/CustomConfirmModel';
import GeoJSON from 'ol/format/GeoJSON';
import { Typeahead } from 'react-bootstrap-typeahead';
import './S124NavWarnFormV2.css';
import * as turf from '@turf/turf';

const S124NavWarnForm = ({ onResetFormData, onEditCancel, onGeometryDisbledClick, s124formData }) => {

    const { s124edit, s124listvalue, featureInfoRecords, unregisterFeatureInfoClickHandlers,
        registerFeatureInfoClickHandler, updateS124edit, getWarnings, getWarningNumbers, getYears,
        getMessageTypes, updateS124V2activeKey, updateSelectedOption, s124FeatureDeleteFlag,
        s124SimpleFormCancelFlag, updateS124SimpleFormCancelFlag } = useUtility();

    const { olMap, stopDrawAction, clearVectorSource, createStylingVectorLayerWithStyles,
        updateS124NavWarningOverLayVisible, updateAttributeQueryOverLayVisible,
        refreshS124NavWarnMap, hightLightSelectedFeature, s124DrawLineButtonActive,
        updateS124DrawLineButtonActive, s124DrawPolygonButtonActive, updateS124DrawPolygonButtonActive,
        s124DrawPointButtonActive, updateS124DrawPointButtonActive } = useContext(OLMapContext);

    const [isShowEditModal, setIsShowEditModal] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});
    const [formData, setFormData] = useState(S124NavWarnFormInitialData);
    const [drawCoordinates, setDrawCoordinates] = useState('');
    const [yearsArr, setYearsArr] = useState([]);
    const [s124NavWarninglist, setS124NavWarninglist] = useState([]);
    const [s124NavWarnTypeDetails, setS124NavWarnTypeDetails] = useState([]);
    const [s124NavWarnTypeGeneralList, setS124NavWarnTypeGeneralList] = useState([]);
    const [s124NavWarnAgencyResponsibleList, setS124NavWarnAgencyResponsibleList] = useState([]);
    const [navWarnCategoryOptions, setNavWarnCategoryOptions] = useState([]);

    const [s124navWarnRefMessageIdList, sets124navWarnRefMessageIdList] = useState([]);
    const [s124navWarnRefList, sets124navWarnRefList] = useState([]);

    const [toDaydate] = useState(new Date());
    const [intChartList, setIntChartList] = useState([]);
    const [localAreaList, setLocalAreaList] = useState([]);

    const typeaheadRef = useRef(null);
    const typeaheadLocalAreaRef = useRef(null);
    const [selectedChatNumber, setSelectedChatNumber] = useState([]);
    const [selectedAreaNames, setSelectedAreaNames] = useState([]);

    const [vector, setVector] = useState();
    const [isValid, setIsValid] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [globalChartNumbers, setGlobalChartNumbers] = useState([]);
    const [featureList, setFeatureList] = useState([]);
    const [updateGenChatList, setUpdateGenChatList] = useState([]);

    useEffect(() => {
        if (s124SimpleFormCancelFlag === true) {
            setIsSubmitted(false);
        }
    }, [updateS124SimpleFormCancelFlag])

    useEffect(() => {
        if (Object.keys(s124formData).length === 0 && !s124edit) {
            setDrawCoordinates('');
            setGlobalChartNumbers([]);
            setSelectedChatNumber([]);
            setSelectedAreaNames([]);
            setFormData(S124NavWarnFormInitialData);
            setValidationErrors({});
            setIsValid({});
            updateS124DrawLineButtonActive(false);
            updateS124DrawPolygonButtonActive(false);
            updateS124DrawPointButtonActive(false);
            getWarningNumber();
            clearVectorSource();
        }
    }, [s124formData]);

    useEffect(() => {
        getNavWarningsInitialData();
        getWarningNumber();
        setYearsArr(S124NavWarnYears);
        getmessageReferenceId();
    }, [])

    useEffect(() => {
        if (s124FeatureDeleteFlag) {
            getWarningNumber();
        }
    }, [s124FeatureDeleteFlag])

    const S124NavWarnYears = () => {
        const currentYear = new Date().getFullYear(); 
        return [String(currentYear)];
    };

    const getNavWarningsInitialData = async () => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.navWarning_Enums}`);
            if (apiResponse?.data) {
                const apiResponseData = apiResponse.data;
                setS124NavWarninglist(apiResponseData['warningType'] || warning_Type);
                setS124NavWarnTypeGeneralList(apiResponseData['navwarnTypeGeneral'] || navwarn_TypeGeneral);
                setS124NavWarnAgencyResponsibleList(apiResponseData['agencyResponsibleForProduction'] || agency_Responsible_For_Production);
                sets124navWarnRefList(apiResponseData['refernceType'] || []);
            }
        } catch (error) {
            console.log('Error while fetching S124 nav warning details like warning type country name and ..etc', error);
        }
    }

    const getWarningNumber = async () => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.S124NavWarnNextWarningnumber}`);
            if (apiResponse?.data) {
                const nextWarningNumber = apiResponse.data;
                setFormData(prevState => {
                    const updatedFormData = {
                        ...prevState,
                        warningNumber: nextWarningNumber || []
                    };
                    return updatedFormData;
                });
            }
        } catch (error) {
            console.log('Error while fetching S124 nav warning number', error);
        }
    }

    const getmessageReferenceId = async () => {
        try {
            const apiResponse = await axios.get(S124NavigationalwarningsAPIs.S124MessageId('referenceMessageId'));
            if (apiResponse?.data) {
                const messageid = apiResponse.data;
                sets124navWarnRefMessageIdList(messageid);
            }
        } catch (error) {
            console.log('Error while fetching S124 nav warning number', error);
        }
    }

    const getNavWarnCategory = async (typeGeneral) => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.S124NavWarnRelation}`, {
                params: {
                    value: 'type_general',
                    attribute: typeGeneral,
                }
            });
            if (apiResponse?.data && apiResponse?.data?.length > 0) {
                setNavWarnCategoryOptions(apiResponse.data || []);
                setFormData(prevFormData => ({
                    ...prevFormData,
                    information: '',
                    navWarnCategory: '',
                    navwarnTypeDetails: '',
                }));
            } else {
                toast.info('No navigational warning categories are available');
            }

        } catch (error) {
            console.log('Error while fetching S124 nav warning category', error);
        }
    }

    const getNavWarnTypeDetails = async (category) => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.S124NavWarnRelation}`, {
                params: {
                    value: 'category',
                    attribute: category,
                }
            });

            if (apiResponse?.data && apiResponse?.data?.length > 0) {
                setS124NavWarnTypeDetails(apiResponse.data || [])
            } else {
                toast.info('No navigational warning type details are available');
            }

        } catch (error) {
            console.log('Error while fetching S124 navigational warning type details', error);
        }
    }

    const getWarningInformation = async (typeDetails) => {
        try {
            const apiResponse = await axios.get(`${S124NavigationalwarningsAPIs.S124NavWarnRelation}`, {
                params: {
                    value: 'type_details',
                    attribute: typeDetails,
                }
            });

            if (apiResponse?.data) {
                let information = apiResponse.data[0];
                if (information) {
                    setFormData(prevFormData => ({
                        ...prevFormData,
                        information: information
                    }));
                }
            } else {
                toast.info('No navigational warning information is available');
            }

        } catch (error) {
            console.log('Error while fetching S124 navigational warning type details', error);
        }
    }

    useEffect(() => {
        if (typeof onResetFormData === 'function' && !s124edit) {
            onResetFormData(() => {
                setFormData(S124NavWarnFormInitialData);
                setValidationErrors({});
                setIsValid({});
                setDrawCoordinates('');
                updateS124DrawLineButtonActive(false);
                updateS124DrawPolygonButtonActive(false);
                updateS124DrawPointButtonActive(false);
                setSelectedChatNumber([]);
                setSelectedAreaNames([]);
                //getWarningNumber();
            });
        }
    }, [onResetFormData, s124edit]);

    useEffect(() => {
        getNavWarningsInitialData();
        setYearsArr(S124NavWarnYears);
        getmessageReferenceId();
    }, [])

    useEffect(() => {
        if (!s124edit) {
            getWarningNumber();
        }
    }, [s124edit]);


    useEffect(() => {
        if (drawCoordinates && validationErrors.coordinates) {
            setValidationErrors(prevErrors => ({
                ...prevErrors,
                coordinates: undefined,
            }));
        }
    }, [drawCoordinates, validationErrors.coordinates]);


    useEffect(() => {
        if (formData.information && validationErrors.information) {
            setValidationErrors(prevErrors => ({
                ...prevErrors,
                information: undefined,
            }));
        }
    }, [formData.information, validationErrors.information]);

    useEffect(() => {
        if (formData.generalAreaName && validationErrors.generalAreaName) {
            setValidationErrors(prevErrors => ({
                ...prevErrors,
                generalAreaName: undefined,
            }));
        }
    }, [formData.generalAreaName, validationErrors.generalAreaName]);

    const handleChange = async (label, value) => {

        setFormData(prevData => {
            const newFormData = { ...prevData, [label]: value };
            const { errors, isFormValid } = validateForm(newFormData);
            setValidationErrors(errors);
            setIsValid(isFormValid);
            return newFormData;
        });
        if (label === 'navwarnTypeGeneral' && value != '') {
            await getNavWarnCategory(value);

        }
        if (label === 'navWarnCategory' && value !== '') {
            await getNavWarnTypeDetails(value);
        }
        if (label === 'navwarnTypeDetails' && value !== '') {
            await getWarningInformation(value);
        }
        if (label === 'globalChartNumbers') {
            setGlobalChartNumbers(value);
            updateGeneralAreaName(value);
        }

    };

    const getGenNameForChartNumber = (chartNumber) => {
        const result = updateGenChatList.find(item => item.chartName === chartNumber);
        return result ? result.genName : ''
    };

    const updateGeneralAreaName = (value) => {
        if (s124edit) {
            const newGeneralAreaNames = value
                .map(getGenNameForChartNumber)
                .filter(name => name)
                .join('; ');

            setFormData(prevState => ({
                ...prevState,
                generalAreaName: newGeneralAreaNames,
            }));
        }
        else {
            let matchedTitles = [];
            const extractMainChartNumber = (chartNumber) => {
                const match = chartNumber.match(/^(\d+)/);
                return match ? match[1] : chartNumber;
            };

            featureList.forEach(feature => {
                const natChart = extractMainChartNumber(String(feature.properties.nat_chart_));
                value.forEach(val => {
                    const valStr = extractMainChartNumber(String(val));
                    if (valStr === natChart) {
                        if (!matchedTitles.includes(feature.properties.engtitle)) {
                            matchedTitles.push(feature.properties.engtitle);
                        }
                    }
                });
            });

            var mstring = '';
            for (let i = 0; i < matchedTitles.length; i++) {
                mstring += matchedTitles[i];
                if (i < matchedTitles.length - 1) {
                    mstring += '; ';
                }
            }
            setFormData(prevState => ({
                ...prevState,
                generalAreaName: mstring
            }));
        }
    };

    const formatDateTime = (dateTime) => {
        if (!dateTime) return '';
        const formattedDateTime = dateTime.replace('Z', '').slice(0, 19);
        return formattedDateTime;
    };

    const handleDrawLine = (selecteddrawtype) => {

        updateS124DrawLineButtonActive(true);
        updateS124DrawPolygonButtonActive(false);
        updateS124DrawPointButtonActive(false);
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

        updateS124DrawLineButtonActive(false);
        updateS124DrawPolygonButtonActive(true);
        updateS124DrawPointButtonActive(false);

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
        updateS124DrawLineButtonActive(false);
        updateS124DrawPolygonButtonActive(false);
        updateS124DrawPointButtonActive(true);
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
        setDrawCoordinates('');
        setIntChartList([]);
        setLocalAreaList([]);

        unregisterFeatureInfoClickHandlers("other", olMap);
        const { drawLayer, drawInteraction, vectorLayer, sourceProjection, destinationProjection } =
            initializeDrawAndVectorLayers(drawType, vectorFillStyle, vectorStrokeStyle);

        olMap.addLayer(vectorLayer);
        olMap.addLayer(drawLayer);
        olMap.addInteraction(drawInteraction);

        drawInteraction.on('drawstart', function () {
            olMap.getViewport();
        });

        drawInteraction.on('drawend', async (event) => {
            try {
                const feature = event.feature;
                const drawGeometry = feature.getGeometry();
                const drawGeometryEPSG4326 = drawGeometry.clone().transform('EPSG:3857', 'EPSG:4326');
                const geometryType = drawGeometryEPSG4326.getType();
                const coordinates = drawGeometryEPSG4326.getFlatCoordinates();
                function processCoordinates(decimalCoordinates) {
                    const numCoordinates = decimalCoordinates.length / 2;
                    const results = [];
                    for (let i = 0; i < numCoordinates; i++) {
                        const lon = decimalCoordinates[i * 2];
                        const lat = decimalCoordinates[i * 2 + 1];
                        results.push(convertCoordinate(lat, lon));
                    }
                    return results;
                }

                if (geometryType === 'Point') {
                    const pointLatLon = processCoordinates(coordinates);
                    setDrawCoordinates(pointLatLon);
                } else if (geometryType === 'LineString') {
                    const lineLatLon = processCoordinates(coordinates);
                    const coordinateString = lineLatLon.join('\n');
                    setDrawCoordinates(coordinateString);
                } else if (geometryType === 'Polygon') {
                    const polygonCoordinates = drawGeometryEPSG4326.getCoordinates();
                    const allRingsLatLon = polygonCoordinates.map(ring => {
                        const ringLatLon = processCoordinates(ring.flat());
                        return ringLatLon.join('\n');
                    });
                    const coordinateString = allRingsLatLon.join('\n\n');
                    setDrawCoordinates(coordinateString);
                }

                const lonLat = coordinates.join(' ');
                setFormData(prevState => ({
                    ...prevState,
                    coordinates: lonLat
                }));

                const promises = [
                    getChartNumbers(lonLat, drawType),

                    new Promise((resolve) => {
                        vectorLayer.getSource().addFeatures(feature);
                        resolve();
                    }),
                    new Promise((resolve) => {
                        olMap.removeInteraction(drawInteraction);
                        resolve();
                    }),
                    new Promise((resolve) => {
                        registerFeatureInfoClickHandler('click', onGeometryDisbledClick, olMap);
                        resolve();
                    }),
                    new Promise((resolve) => {
                        updateS124DrawLineButtonActive(false);
                        updateS124DrawPolygonButtonActive(false);
                        updateS124DrawPointButtonActive(false);
                        resolve();
                    }),
                    new Promise((resolve) => {
                        getLocalAreas(coordinates, drawType);
                        resolve();
                    }),
                ];
                await Promise.all(promises);

            } catch (error) {
                console.error('An error occurred:', error);
            }
        });
    };

    function toDMS(value) {
        const absoluteValue = Math.abs(value);
        const degrees = Math.floor(absoluteValue);
        const minutes = Math.floor((absoluteValue - degrees) * 60);
        const seconds = ((absoluteValue - degrees - minutes / 60) * 3600).toFixed(2);
        return { degrees, minutes, seconds };
    }

   
    

    function convertCoordinate(lat, long) {
        long = ((long + 180) % 360 + 360) % 360 - 180;
       
        const latDMS = toDMS(lat);
        const longDMS = toDMS(long);

        const latDirection = lat >= 0 ? 'N' : 'S';
        const longDirection = long >= 0 ? 'E' : 'W';

        const formattedLatitude = `${latDMS.degrees}-${latDMS.minutes}.${latDMS.seconds.slice(0, 2)}${latDirection}`;
        const formattedLongitude = `${longDMS.degrees}-${longDMS.minutes}.${longDMS.seconds.slice(0, 2)}${longDirection}`;

        return `${formattedLatitude} ${formattedLongitude}`;
    }

    const getChartNumbers = async (coords, geometryType) => {
        const coordArray = coords.split(' ').map(coord => parseFloat(coord));
        let formattedCoords;
        switch (geometryType) {
            case 'Polygon':
                formattedCoords = coordArray.map((_, i, arr) =>
                    i % 2 === 0 && i + 1 < arr.length
                        ? `${arr[i]} ${arr[i + 1]}`
                        : null
                ).filter(coord => coord !== null).join(', ');
                formattedCoords = `((${formattedCoords}, ${formattedCoords.split(', ')[0]}))`;
                break;
            case 'LineString':
                formattedCoords = coordArray.map((_, i, arr) =>
                    i % 2 === 0 && i + 1 < arr.length
                        ? `${arr[i]} ${arr[i + 1]}`
                        : null
                ).filter(coord => coord !== null).join(', ');
                formattedCoords = `(${formattedCoords})`;
                break;
            case 'Point':
            default:
                formattedCoords = `${coordArray[0]} ${coordArray[1]}`;
                formattedCoords = `(${formattedCoords})`;
                break;
        }

        const cqlFilter = `INTERSECTS(the_geom, ${geometryType.toUpperCase()}${formattedCoords})`;
        const featureUrl = `${S124NavWarnGeoserverUrl}/geoserver/NC_S100ws/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=NC_S100ws:${S124NavWarningENCLayer}&outputFormat=application/json&cql_filter=${encodeURIComponent(cqlFilter)}`;
        try {
            //const queryParams = { param: featureUrl };

            //const response = await axios.get(`${nodeServerUrl}/getFeatureInfo`, { params: queryParams });
            const response = await axios.get(featureUrl);

            if (response.data.features && response.data.features.length > 0) {
                const vectorLayer = createStylingVectorLayerWithStyles();
                const geojsonFormat = new GeoJSON();
                const features = geojsonFormat.readFeatures(response.data, {
                    featureProjection: 'EPSG:3857'
                });

                if (vectorLayer && olMap) {
                    vectorLayer.getSource().clear();
                    vectorLayer.getSource().addFeatures(features);
                    olMap.addLayer(vectorLayer);
                    setVector(vectorLayer); // Ensure setVector is defined
                }

                const featuresList = response.data.features;
                setFeatureList(featuresList);
                const selectedPropertiesArray = featuresList.map(({ properties: { int_chart_, nat_chart_, int_area, engtitle } }) => ({
                    ChartNumber: `${nat_chart_}[${int_chart_}]`,
                    GeneralArea: int_area,
                    locality: engtitle
                }));

                const seen = new Set();
                const uniquePropertiesArray = selectedPropertiesArray.filter(item => {
                    const key = `${item.ChartNumber}|${item.GeneralArea}|${item.locality}`;
                    if (seen.has(key)) {
                        return false;
                    }
                    seen.add(key);
                    return true;
                });
                const chartNumbers = uniquePropertiesArray.map(item => item.ChartNumber);
                setIntChartList(chartNumbers);
            } else {
                toast.info('There are no chart numbers available at this location');
                setDrawCoordinates('');
                updateS124DrawPointButtonActive(false);
                updateS124DrawLineButtonActive(false);
                updateS124DrawPolygonButtonActive(false);
            }
            stopDrawAction();
            updateAttributeQueryOverLayVisible(false);
            updateS124NavWarningOverLayVisible(false);
        } catch (error) {
            toast.error('Unable to fetch geoserver features due to network error, Please try after some time.');
            stopDrawAction();
        }
    };

    const flattenToPairs = (coords) => {
        const pairs = [];
        for (let i = 0; i < coords.length; i += 2) {
            pairs.push([coords[i], coords[i + 1]]);
        }
        return pairs;
    };

    const flattenToPolygon = (coords) => {
        const polygon = flattenToPairs(coords);
        // Ensure the polygon is closed
        if (polygon[0][0] !== polygon[polygon.length - 1][0] || polygon[0][1] !== polygon[polygon.length - 1][1]) {
            polygon.push(polygon[0]); // Close the polygon
        }
        return [polygon]; // Return as a nested array
    };

    const getLocalAreas = async (coords, geoType) => {
        const featureUrl = `${S124NavWarnGeoserverUrl}/geoserver/NC_S100ws/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=NC_S100ws:${S124NavWarningLocalAreaLayer}&outputFormat=application/json`;

        try {
            //const queryParams = { param: featureUrl };
           // const response = await axios.get(`${nodeServerUrl}/getFeatureInfo`, { params: queryParams });
            const response = await axios.get(featureUrl);
            const features = response.data.features || []; // Default to empty array if no features

            let drawnTurfFeature;

            // Create the turf feature based on geoType
            switch (geoType) {
                case 'Point':
                    drawnTurfFeature = turf.point(coords); // [longitude, latitude]
                    break;
                case 'LineString':
                    const lineCoords = flattenToPairs(coords);
                    drawnTurfFeature = turf.lineString(lineCoords);
                    break;
                case 'Polygon':
                    const polygonCoords = flattenToPolygon(coords);
                    drawnTurfFeature = turf.polygon(polygonCoords);
                    break;
                default:
                    console.error('Invalid geometry type');
                    return;
            }

            // Find intersecting features
            const intersectingFeaturesList = features.filter((feature) => {
                const turfFeature = turf.feature(feature.geometry);
                switch (geoType) {
                    case 'Point':
                        return turf.booleanPointInPolygon(drawnTurfFeature, turfFeature);
                    case 'LineString':
                        return turf.lineIntersect(turfFeature, drawnTurfFeature).features.length > 0;
                    case 'Polygon':
                        return turf.booleanOverlap(turfFeature, drawnTurfFeature) || turf.booleanWithin(turfFeature, drawnTurfFeature);
                    default:
                        return false;
                }
            });

           

            if (intersectingFeaturesList.length > 0) {
                const vectorLayer = createStylingVectorLayerWithStyles();
                const geojsonFormat = new GeoJSON();
                const geojsonFeatures = geojsonFormat.readFeatures(
                    { type: "FeatureCollection", features: intersectingFeaturesList },
                    { featureProjection: 'EPSG:3857' }
                );
                if (vectorLayer && olMap) {
                    vectorLayer.getSource().clear();
                    vectorLayer.getSource().addFeatures(geojsonFeatures);
                    olMap.addLayer(vectorLayer);
                    setVector(vectorLayer);
                }

                const localAreas = Array.from(new Set(
                    intersectingFeaturesList.map((feature) => feature?.properties?.name)
                ));

                setLocalAreaList(localAreas);
            } else {
              
            }

            updateAttributeQueryOverLayVisible(false);
            updateS124NavWarningOverLayVisible(false);
        } catch (error) {
            toast.error("Unable to fetch geoserver features due to network error, Please try after some time.");
        }
    };

    const handleDateTimeChange = (e) => {
        const { id, value } = e.target;
        const updatedValue = value + 'Z';
        setFormData(prevState => ({
            ...prevState,
            [id]: updatedValue
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        const { errors, isFormValid } = validateForm(formData);
        setValidationErrors(errors);
        setIsValid(isFormValid);

        if (isFormValid) {
            try {
                const dataSetFileIdentifier = `NW_${formData.warningNumber}_${formData.year}`;
                formData.datasetFileIdentifier = dataSetFileIdentifier;
                formData.publicationDate = toDaydate.toISOString().split('.')[0] + 'Z';
                formData.navwarnpreambleId = dataSetFileIdentifier + '.00';
                formData.geometryId = dataSetFileIdentifier;
                formData.navwarnpartId = dataSetFileIdentifier + '.00' + '.01';
                formData.chartNumber = selectedChatNumber;
                formData.geometryId = formData.navwarnpartId;
                formData.locationName = formData.localityName;
                const newUpdatedJsonObject = s124NavWarnFormSubmitData(formData);

                const response = await axios.post(`${S124NavigationalwarningsAPIs.createS124NavigationalWarning}`, newUpdatedJsonObject);
                if (response.data === 'Navigational warning created successfully') {
                    toast.success(response.data);
                    setFormData(S124NavWarnFormInitialData);
                    setSelectedChatNumber([]);
                    setSelectedAreaNames([]);
                    setValidationErrors({});
                    setIsSubmitted(false);
                    setDrawCoordinates('');
                    clearVectorSource();
                    setFormData(prevState => ({
                        ...prevState,
                        localityName: [], 
                    }));
                    setTimeout(async () => {
                        olMap.removeLayer(vector);
                        refreshS124NavWarnMap();
                        registerFeatureInfoClickHandler('click', onGeometryDisbledClick, olMap);
                        goToExtend(formData.coordinates, formData.geometryType, hightLightSelectedFeature, olMap);
                        getWarningNumber();
                        getS124FilterInitialValues();
                    }, 100);


                } else if (response.data === 'This navigational warning already existed') {
                    if (s124edit) {
                        setIsShowEditModal(true);
                    } else {
                        toast.warn(response.data);
                        setFormData(S124NavWarnFormInitialData);
                        setValidationErrors({});
                        setIsSubmitted(false);
                        setDrawCoordinates('');
                        setSelectedChatNumber([]);
                        setSelectedAreaNames([]);
                        updateS124DrawLineButtonActive(false);
                        updateS124DrawPolygonButtonActive(false);
                        updateS124DrawPointButtonActive(false);
                        registerFeatureInfoClickHandler('click', onGeometryDisbledClick, olMap);
                        setFormData(prevState => ({
                            ...prevState,
                            localityName: [], 
                        }));
                    }
                } else {
                    toast.warning(response.data);
                }
            } catch (error) {
                toast.error('Navigational warning creation failed due to network error, Please try after some time.');
            }
        } else {
            setValidationErrors(errors);
            setIsValid(false);
        }
    };

    const normalizeLongitude = (longitude) => {
        return ((longitude + 180) % 360 + 360) % 360 - 180;
    };
   
    const coordinatesConverstion = (objCoordinates) => {
        const coordinateArray = objCoordinates.split(' ').map(Number);
        const coordinatePairs = [];
    
        for (let i = 0; i < coordinateArray.length; i += 2) {
            // Normalize longitude before adding to pairs
            const latitude = coordinateArray[i];
            let longitude = coordinateArray[i + 1];
            longitude = normalizeLongitude(longitude); // Ensure longitude is within -180 to 180
            coordinatePairs.push([longitude, latitude]);
        }
        
        const requiredCoordinates = convertingtoDMSCoordinates(coordinatePairs);
        setDrawCoordinates(requiredCoordinates);
    };

    const handlereset = () => {
        stopDrawAction();
        updateS124DrawPointButtonActive(false);
        updateS124DrawLineButtonActive(false);
        updateS124DrawPolygonButtonActive(false);
        setValidationErrors({});
        setIsValid({})
        setDrawCoordinates('');
        clearVectorSource();
        setFormData(S124NavWarnFormInitialData);
        olMap.removeLayer(vector);
        setIsSubmitted(false);
        getWarningNumber();
        setIntChartList([]);
        setSelectedChatNumber([]);
        setSelectedAreaNames([]);
        registerFeatureInfoClickHandler('click', onGeometryDisbledClick, olMap);
        setFormData(prevState => ({
            ...prevState,
            localityName: [], 
        }));

    };

    const updates124Navigationalwarning = async () => {
        setIsSubmitted(true);
        const editUpdatedJsonObject = s124NavWarnFormSubmitData(formData);
        if (editUpdatedJsonObject) {
            await axios.put(`${S124NavigationalwarningsAPIs.s124NavWarningFormUpdate}/${formData.datasetFileIdentifier}`, editUpdatedJsonObject)
                .then(response => {
                    if (response.data === 'Navigational warning updated sucessfully') {
                        toast.success(response.data);
                        setFormData(S124NavWarnFormInitialData);
                        setIsSubmitted(false);
                        setValidationErrors({});
                        setDrawCoordinates('');
                        setSelectedChatNumber([]);
                        setSelectedAreaNames([]);
                        updateS124DrawLineButtonActive(false);
                        updateS124DrawPolygonButtonActive(false);
                        updateS124DrawPointButtonActive(false);
                        updateS124edit(false);
                        setFormData(prevState => ({
                            ...prevState,
                            localityName: [], 
                        }));
                        setTimeout(async () => {
                            olMap.removeLayer(vector);
                            refreshS124NavWarnMap();
                            goToExtend(formData.coordinates, formData.geometryType, hightLightSelectedFeature, olMap);
                            await getWarningNumber();
                            getS124FilterInitialValues();
                        }, 100);
                        setFormData(S124NavWarnFormInitialData);
                        setIsShowEditModal(false);
                        registerFeatureInfoClickHandler('click', onGeometryDisbledClick, olMap);

                    }
                })
                .catch(error => {
                    toast.error('Navigational warning update failed due to network error, Please try after some time.');
                });
        }
    };

    const handleCloseEditModel = () => {
        setIsShowEditModal(false);
    }

    useEffect(() => {
        if (s124edit) {
            getFormData();
            setIsSubmitted(true);
        }
    }, [s124edit]);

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
                        ...overLayObj["S124:Dataset"],
                        ...overLayObj["S124:NavwarnPreamble"],
                        ...overLayObj["S124:NavwarnPart"],
                        ...overLayObj["S124:geometry"],
                        ...overLayObj["S124:Reference"]
                    }));

                    const objCoordinates = overLayObj["S124:geometry"];
                    const coordinatesTrim = objCoordinates.coordinates.trim();
                    coordinatesConverstion(coordinatesTrim);

                    const chartNumber = overLayObj["S124:NavwarnPreamble"].chartNumber
                    .flatMap(item => item.split(',')) 
                    .map(item => item.trim())        
                    .filter(item => item !== '');


                    const areaArray = overLayObj["S124:NavwarnPreamble"].localityName
                        .map(item => item.split('[')[0])
                        .filter(item => item.trim() !== ''); // Filter out any empty or whitespace strings

                    setFormData(prevState => ({
                        ...prevState,
                        chartNumber: chartNumber,
                        localityName: areaArray || []
                    }));
                    if (chartNumber.length > 0) {
                        setIntChartList(chartNumber);
                        setSelectedChatNumber(chartNumber);
                    }
                    if (areaArray.length > 0) {
                        setLocalAreaList(areaArray);
                        setSelectedAreaNames(areaArray);
                    }

                    if (s124edit) {
                        const genNames = String(overLayObj["S124:NavwarnPreamble"].generalAreaName).split(';');
                        for (let i = 0; i < chartNumber.length; i++) {
                            setUpdateGenChatList(prevState => {
                                const isDuplicate = prevState.some(item =>
                                    item.chartName === chartNumber[i] && item.genName === genNames[i]
                                );
                                if (!isDuplicate) {
                                    return [
                                        ...prevState,
                                        {
                                            chartName: String(chartNumber[i]),
                                            genName: genNames[i]
                                        }
                                    ];
                                }
                                return prevState;
                            });
                        }
                    }

                    setSelectedChatNumber(chartNumber);
                    updateS124DrawLineButtonActive(false);
                    updateS124DrawPolygonButtonActive(false);
                    updateS124DrawPointButtonActive(false);
                    setValidationErrors({});
                    switch (overLayObj["S124:geometry"].geometryType) {
                        case 'Line':
                            updateS124DrawLineButtonActive(true);
                            break;
                        case 'Polygon':
                            updateS124DrawPolygonButtonActive(true);
                            break;
                        case 'Point':
                            updateS124DrawPointButtonActive(true);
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

    const getS124FilterInitialValues = async () => {
        await getWarnings();
        await getMessageTypes();
        await getWarningNumbers();
        await getYears();
        updateS124V2activeKey('0');
        updateSelectedOption('All in-force warnings');
    }

    const cancelgeometry = () => {
        setDrawCoordinates('');
        updateS124DrawLineButtonActive(false);
        updateS124DrawPointButtonActive(false);
        updateS124DrawPolygonButtonActive(false);
        clearVectorSource();
        setIntChartList([]);
        setSelectedChatNumber([]);
        setSelectedAreaNames([]);
        setFormData(prevState => {
            const updatedFormData = {
                ...prevState,
                chartNumber: [],
                generalAreaName: '',
                coordinates: ''
            };
            const { errors, isFormValid } = validateForm(updatedFormData);
            setValidationErrors(errors);
            setIsValid(isFormValid);
    
            return updatedFormData;
        });
    };

    const formatDateTimeLocal = (date) => {
        const d = new Date(date);
        return d.toISOString().slice(0, 16);
    };

    return (
        <div style={{ position: 'relative' }}>
            <Card>
                <CardBody className='p-0' style={{ maxHeight: 'calc(100vh - 184px)', height: '100vh', minHeight: '100%', overflow: 'auto', position: 'relative' }}>
                    <Form>
                        {s124edit && (
                            <div className='text-end px-3 pt-1'><i className='bi bi-x-circle me-1' style={{ cursor: 'pointer' }} title="Cancel Edit" onClick={onEditCancel}></i></div>
                        )}
                        <div className={`p-3 ${s124edit ? 'pt-1' : ''}`}>
                            <Row>
                                <Col md={9} title='Geometry' className='pe-1'>
                                    <Form.Floating className='mb-3'>
                                        <Form.Control
                                            as="textarea"
                                            placeholder="Geometry"
                                            id="Geometry"
                                            value={drawCoordinates}
                                            onChange={(e) => handleChange('coordinates', e.target.value)}
                                            isInvalid={isSubmitted && (!!validationErrors.coordinates || !formData.coordinates)}
                                            isValid={isSubmitted && !validationErrors.coordinates && !!formData.coordinates}
                                            rows={2}
                                        >

                                        </Form.Control>
                                        <label htmlFor="Geometry">
                                            <Stack direction="horizontal">
                                                <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    Coordinates
                                                </label>
                                                <span className="text-danger"> *</span>
                                            </Stack>
                                        </label>
                                        {drawCoordinates &&
                                            <i className='bi bi-x' onClick={cancelgeometry} style={{ cursor: 'pointer', position: 'absolute', top: '10px', right: '14px', fontSize: '24px' }}></i>
                                        }
                                    </Form.Floating>
                                </Col>
                                <Col md={3} className='ps-1'>
                                    <Stack direction="horizontal" className="mb-3 mt-0" style={{ float: 'right' }}>
                                        <div className="p-0">
                                            <ButtonGroup aria-label="geometryButtonGroup">
                                                <Button variant="outline-secondary" size="sm" title='Point' id="btn-Point" onClick={() => handleDrawPoint('Point')} active={s124DrawPointButtonActive} disabled={!!s124listvalue}><i className="bi bi-geo-fill"></i></Button>
                                                <Button variant="outline-secondary" size="sm" style={{ borderRight: '0', borderLeft: '0' }} title='Line' id="btn-LineString" onClick={() => handleDrawLine('Line')} active={s124DrawLineButtonActive} disabled={!!s124listvalue}><i className="bi bi-activity"></i></Button>
                                                <Button variant="outline-secondary" size="sm" title='Polygon' id="btn-Polygon" onClick={() => handleDrawPolygon('Polygon')} active={s124DrawPolygonButtonActive} disabled={!!s124listvalue}> <i className="bi bi-pentagon"></i></Button>
                                            </ButtonGroup>
                                        </div>
                                    </Stack>
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='Warning Number'>
                                    <Form.Floating className='mb-3'>
                                        <Form.Control
                                            type="text"
                                            placeholder="Warning Number"
                                            id="WarningNumber"
                                            value={formData.warningNumber}
                                            isInvalid={isSubmitted && (!!validationErrors.warningNumber || !formData.warningNumber)}
                                            isValid={isSubmitted && !validationErrors.warningNumber && !!formData.warningNumber}
                                            readOnly
                                        />
                                        <label htmlFor="WarningNumber">
                                            <Stack direction="horizontal">
                                                <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    Warning Number
                                                </label>
                                                <span className="text-danger"> *</span>
                                            </Stack>
                                        </label>
                                    </Form.Floating>
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='Year'>
                                    <TypeaheadField
                                        id="Year"
                                        label="Year"
                                        options={yearsArr}
                                        labelKey="year"
                                        className='mb-3'
                                        selected={formData.year ? [formData.year] : []}
                                        onChange={(selected) => handleChange('year', selected[0] || '')}
                                        placeholder="Select Year"
                                        isInvalid={isSubmitted && (!!validationErrors.year || !formData.year)}
                                        isValid={isSubmitted && !validationErrors.year && !!formData.year}
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='WarningType'>
                                    <TypeaheadField
                                        id="typeHeadWarningType"
                                        label="Warning Type"
                                        options={s124NavWarninglist?.sort((a, b) => a.localeCompare(b))}
                                        placeholder="Select Warning Type"
                                        selected={formData.warningType ? [formData.warningType] : []}
                                        onChange={(selected) => handleChange('warningType', selected[0] || '')}
                                        className='mb-3'
                                        isInvalid={isSubmitted && (!!validationErrors.warningType || !formData.warningType)}
                                        isValid={isSubmitted && !validationErrors.warningType && !!formData.warningType}
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='ProductionAgency'>
                                    <TypeaheadField
                                        id="typeHeadProductionAgency"
                                        label="Production Agency"
                                        options={s124NavWarnAgencyResponsibleList?.sort((a, b) => a.localeCompare(b))}
                                        selected={formData.agencyResponsibleForProduction ? [formData.agencyResponsibleForProduction] : []}
                                        onChange={(selected) => handleChange('agencyResponsibleForProduction', selected[0] || '')}
                                        placeholder="Select Production Agency"
                                        className='mb-3'
                                        isInvalid={isSubmitted && (!!validationErrors.agencyResponsibleForProduction || !formData.agencyResponsibleForProduction)}
                                        isValid={isSubmitted && !validationErrors.agencyResponsibleForProduction && !!formData.agencyResponsibleForProduction}
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='NavWarnTypeGeneral'>
                                    <TypeaheadField
                                        id="typeHeadNavWarnTypeGeneral"
                                        label="Warning Type General"
                                        options={s124NavWarnTypeGeneralList?.sort((a, b) => a.localeCompare(b))}
                                        selected={formData.navwarnTypeGeneral ? [formData.navwarnTypeGeneral] : []}
                                        onChange={(selected) => handleChange('navwarnTypeGeneral', selected[0] || '')}
                                        placeholder="Select Nav Warn Type General"
                                        className='mb-3'
                                        isInvalid={isSubmitted && (!!validationErrors.navwarnTypeGeneral || !formData.navwarnTypeGeneral)}
                                        isValid={isSubmitted && !validationErrors.navwarnTypeGeneral && !!formData.navwarnTypeGeneral}
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='NavWarnCategory'>
                                    <TypeaheadField
                                        id="NavWarnCategory"
                                        label="Warning Category"
                                        options={navWarnCategoryOptions?.sort((a, b) => a.localeCompare(b))}
                                        selected={formData.navWarnCategory ? [formData.navWarnCategory] : []}
                                        onChange={(selected) => handleChange('navWarnCategory', selected[0] || '')}
                                        placeholder="Select NavWarn Category"
                                        className='mb-3'
                                        isInvalid={isSubmitted && (!!validationErrors.navWarnCategory || !formData.navWarnCategory)}
                                        isValid={isSubmitted && !validationErrors.navWarnCategory && !!formData.navWarnCategory}
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='TypeDetails'>
                                    <TypeaheadField
                                        id="TypeDetails"
                                        label="Warning Type Details"
                                        options={s124NavWarnTypeDetails?.sort((a, b) => a.localeCompare(b))}
                                        selected={formData.navwarnTypeDetails ? [formData.navwarnTypeDetails] : []}
                                        onChange={(selected) => handleChange('navwarnTypeDetails', selected[0] || '')}
                                        placeholder="Select Type Details"
                                        className='mb-3'
                                        isInvalid={isSubmitted && (!!validationErrors.navwarnTypeDetails || !formData.navwarnTypeDetails)}
                                        isValid={isSubmitted && !validationErrors.navwarnTypeDetails && !!formData.navwarnTypeDetails}
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='WarningInformation'>
                                    <Form.Floating className='mb-3'>
                                        <Form.Control
                                            as='textarea'
                                            type="text"
                                            placeholder="Warning Information"
                                            id="WarningInformation"
                                            value={formData.information}
                                            onChange={(e) => handleChange('information', e.target.value)}
                                            isInvalid={isSubmitted && (!!validationErrors.information || !formData.information)}
                                            isValid={isSubmitted && !validationErrors.information && !!formData.information}
                                            rows={3}
                                            style={{ height: '75px' }}
                                        />
                                        <label htmlFor="WarningInformation">
                                            <Stack direction="horizontal">
                                                <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    Warning Information
                                                </label>
                                                <span className="text-danger"> *</span>
                                            </Stack>
                                        </label>
                                    </Form.Floating>
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='ChartNumbers'>
                                    <Form.Floating className='mb-3'>
                                        <Form.Control as={Typeahead}
                                            multiple
                                            className="mb-3"
                                            id="chartNumbers"
                                            style={{ minHeight: '58px', height: 'auto' }}
                                            onChange={(selected) => {
                                                setSelectedChatNumber(selected);
                                                setFormData(prevState => ({
                                                    ...prevState,
                                                    chartNumber: selected,
                                                }));
                                                handleChange('globalChartNumbers', selected); // Global state update
                                                typeaheadRef.current.toggleMenu();
                                            }}
                                            options={intChartList}
                                            placeholder="Chart Numbers"
                                            ref={typeaheadRef}
                                            selected={selectedChatNumber}
                                            isInvalid={isSubmitted && (!!validationErrors.chartNumber || !formData.chartNumber?.length)}
                                            isValid={isSubmitted && !validationErrors.chartNumber && formData.chartNumber?.length > 0}
                                        />
                                        <label htmlFor="chartNumbers">
                                            <Stack direction="horizontal">
                                                <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    Chart Numbers
                                                </label>
                                                <span className="text-danger"> *</span>
                                            </Stack>
                                        </label>
                                    </Form.Floating>
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='GeneralAreaName'>
                                    <Form.Floating className='mb-3'>
                                        <Form.Control
                                            type="text"
                                            placeholder="General Area Name"
                                            id="GeneralAreaName"
                                            value={formData.generalAreaName}
                                            onChange={(e) => handleChange('generalAreaName', e.target.value)}
                                            isInvalid={isSubmitted && (!!validationErrors.generalAreaName || !formData.generalAreaName)}
                                            isValid={isSubmitted && !validationErrors.generalAreaName && !!formData.generalAreaName}
                                        />
                                        <label htmlFor="GeneralAreaName">
                                            <Stack direction="horizontal">
                                                <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    General Area Name
                                                </label>
                                                <span className="text-danger"> *</span>
                                            </Stack>
                                        </label>
                                    </Form.Floating>
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='LocalityName'>
                                   
                                    <Form.Floating className='mb-3'>
                                        {localAreaList && localAreaList.length > 0 ? (
                                            <Form.Control
                                                as={Typeahead}
                                                multiple
                                                className="mb-3"
                                                id="LocalityName"
                                                style={{ minHeight: '58px', height: 'auto' }}
                                                onChange={(selected) => {
                                                    setSelectedAreaNames(selected);

                                                    setFormData(prevState => ({
                                                        ...prevState,
                                                        localityName: selected, 
                                                    }));

                                                    handleChange('localityName', selected); 
                                                    typeaheadLocalAreaRef.current.toggleMenu();
                                                }}
                                                options={localAreaList}
                                                placeholder="LocalityName"
                                                ref={typeaheadLocalAreaRef}
                                                selected={selectedAreaNames}
                                                emptyLabel="Please Configure Local Areas"
                                            />
                                        ) : (
                                            <Form.Control
                                                type="text"
                                                id="LocalityName"
                                                placeholder="Enter Locality Name"
                                                autoComplete='off'
                                                value={formData.localityName && formData.localityName[0] ? formData.localityName[0] : ''} 

                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setFormData(prevState => ({
                                                        ...prevState,
                                                        localityName: value ? [value] : [], 
                                                    }));
                                                    handleChange('localityName', value ? [value] : []); 
                                                }}
                                            />
                                        )}
                                        <label htmlFor="LocalityName">
                                            <Stack direction="horizontal">
                                                <label style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                    Locality Name
                                                </label>
                                            </Stack>
                                        </label>
                                    </Form.Floating>
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='Cancellation Date'>
                                    <Form.Floating className='mb-3'>
                                        <Form.Control
                                            type="datetime-local"
                                            step="2"
                                            placeholder="Cancellation Date"
                                            id="cancellationDate"
                                            value={formatDateTime(formData.cancellationDate)}
                                            onChange={handleDateTimeChange}
                                            min={formatDateTimeLocal(new Date())}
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
                                <Col md={12} title='ReferenceMessageId'>
                                    <TypeaheadField
                                        id="referenceMessageId"
                                        label="Reference Message Id"
                                        options={s124navWarnRefMessageIdList}
                                        selected={formData.referenceMessageId ? [formData.referenceMessageId] : []}
                                        onChange={(selected) => handleChange('referenceMessageId', selected[0] || '')}
                                        placeholder="Select a Reference Message Id"
                                        className='mb-3'
                                    // isInvalid={isSubmitted && (!!validationErrors.referenceMessageId || !formData.referenceMessageId)}
                                    // isValid={isSubmitted && !validationErrors.referenceMessageId && !!formData.referenceMessageId} 
                                    />
                                </Col>
                            </Row>
                            <Row>
                                <Col md={12} title='Reference'>
                                    <TypeaheadField
                                        id="referenceCategory"
                                        label="Reference"
                                        options={s124navWarnRefList}
                                        selected={formData.referenceCategory ? [formData.referenceCategory] : []}
                                        onChange={(selected) => handleChange('referenceCategory', selected[0] || '')}
                                        placeholder="Select a Reference"
                                        className='mb-3'
                                    // isInvalid={isSubmitted && (!!validationErrors.reference || !formData.reference)}
                                    // isValid={isSubmitted && !validationErrors.reference && !!formData.reference} 
                                    />
                                </Col>
                            </Row>
                        </div>
                    </Form>
                </CardBody>
                <CardFooter className='p-1'>
                    <Stack direction="horizontal" gap={1}>
                        <Button
                            variant="outline-secondary"
                            title='Save'
                            className="ms-auto"
                            onClick={(e) => handleSubmit(e)}
                        >
                            <i className="bi bi-floppy"></i>
                        </Button>
                        <Button variant="outline-secondary" onClick={handlereset} title='Reset' disabled={!!s124edit}><i className="bi bi-arrow-clockwise"></i></Button>
                    </Stack>
                </CardFooter>
            </Card>
            <CustomConfirmModel
                show={isShowEditModal} title="S-124 Navigational Warning"
                content={'Are you sure you want to update S-124 Navigational Warning ?'}
                onHide={handleCloseEditModel} onSaveChanges={() => updates124Navigationalwarning()} />
        </div>
    );
};

export default S124NavWarnForm;