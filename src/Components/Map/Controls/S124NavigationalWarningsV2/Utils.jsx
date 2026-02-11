import { Style, Stroke, Circle as CircleStyle, Fill } from 'ol/style';
import { Vector as VectorSource } from 'ol/source';
import { Vector as VectorLayer } from 'ol/layer';
import Draw from 'ol/interaction/Draw';

export function initializeDrawAndVectorLayers(drawType, vectorFillStyle, vectorStrokeStyle) {

    const sourceProjection = 'EPSG:4326';
    const destinationProjection = 'EPSG:3857';

    const drawLayerStyle = new Style({
        stroke: new Stroke({
            color: 'rgba(14, 183, 142, 0.8)',
            width: 3,
        }),
        image: new CircleStyle({
            radius: 5,
            stroke: new Stroke({
                color: 'rgba(0, 0, 0, 1)',
                width: 1,
            }),
            fill: new Fill({
                color: 'rgba(14, 183, 142, 1)',
            }),
        }),
    });

    const drawSource = new VectorSource({ projection: destinationProjection });

    const drawLayer = new VectorLayer({
        source: drawSource,
        style: drawLayerStyle,
    });

    const drawInteraction = new Draw({
        source: drawSource,
        type: drawType,
    });

    const vectorLayer = new VectorLayer({
        source: new VectorSource(),
        style: new Style({
            fill: new Fill(vectorFillStyle),
            stroke: new Stroke(vectorStrokeStyle),
        }),
    });

    return {
        drawLayer,
        drawInteraction,
        vectorLayer,
        sourceProjection,
        destinationProjection,
    };
}

export const S124NavWarnFormInitialData = {
    datasetFileIdentifier: '',
    datasetTitle: '',
    datasetReferenceDate: '',
    datasetLanguage: 'eng',
    datasetAbstract: '',
    datasetTopicCategory: '',
    datasetPurpose: '',
    updateNumber: '',
    navwarnpreambleId: '',
    agencyResponsibleForProduction: 'CCG',
    countryName: 'Canada',
    nameOfSeries: 'NAVAREA',
    warningIdentifier: '',
    warningNumber: '',
    warningType: 'Local Navigational Warning',
    year: String(new Date().getFullYear()),
    generalAreaLanguage: 'eng',
    generalAreaName: '',
    locationNameLanguage: 'eng',
    locationName: [],
    chartNumber: [],
    editionDate: '',
    language: '', 
    publicationAffected: '',
    titleLanguage: '',
    title: '',
    publicationDate: '',
    cancellationDate: '',
    navwarnTypeGeneral: '',
    intService: 'true',
    header: '',
    navwarnpartId: '',
    dateStart: '',
    informationLanguage: 'eng',
    information: '',
    navwarnTypeDetails: '',
    geometryId: '',
    srsName: '',
    srsDimension: '',
    coordinates: '',
    geometryType: '',

    navWarnCategory: '',
    localityName: [],
    referenceMessageId: '',
    referenceCategory: '',
};


export const s124NavWarnFormSubmitData = (formData) => {
    const S124Obj = {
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
            "locationName": formData.locationName || [],
            "chartNumber": formData.chartNumber || [],
            "editionDate": formData.editionDate || '',
            "language": formData.language || '',
            "publicationAffected": formData.publicationAffected || '',
            "titleLanguage": formData.datasetLanguage || '',
            "title": formData.title || '',
            "publicationDate": formData.publicationDate || '',
            "cancellationDate": formData.cancellationDate || '',
            "navwarnTypeGeneral": formData.navwarnTypeGeneral || '',
            "intService": formData.intService || '',
            "navWarnCategory": formData.navWarnCategory || '',
            "localityName": formData.localityName || [],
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
            "geometryType": formData.geometryType || '',
        },
    };
    if (formData.referenceMessageId == '') {
        delete S124Obj['S124:Reference'];
    }

    return S124Obj;
}

function toDMS(value) {
    const absoluteValue = Math.abs(value);
    const degrees = Math.floor(absoluteValue);
    const minutes = Math.floor((absoluteValue - degrees) * 60);
    const seconds = ((absoluteValue - degrees - minutes / 60) * 3600).toFixed(2);
    return { degrees, minutes, seconds };
    
}

function convertCoordinate(lat, long) {
    const latDMS = toDMS(lat);
    const longDMS = toDMS(long);
    const latDirection = lat >= 0 ? 'N' : 'S';
    const longDirection = long >= 0 ? 'E' : 'W';
    const formattedLatitude = `${latDMS.degrees}-${latDMS.minutes}.${latDMS.seconds.slice(0, 2)}${latDirection}`;
    const formattedLongitude = `${longDMS.degrees}-${longDMS.minutes}.${longDMS.seconds.slice(0, 2)}${longDirection}`;
    return `${formattedLatitude} ${formattedLongitude}`;
}


function normalizeLongitude(longitude) {
    return ((longitude + 180) % 360 + 360) % 360 - 180;
}

export function convertingtoDMSCoordinates(decimalCoordinates) {
    if (!Array.isArray(decimalCoordinates)) {
        throw new Error('Invalid input format. Please provide an array of coordinates.');
    }

    const isValidNumber = (num) => typeof num === 'number' && !isNaN(num);

    const processPair = ([lat, long], index) => {
        if (!isValidNumber(lat) || !isValidNumber(long)) {
            console.error(`Invalid coordinates at index ${index}: Latitude = ${lat}, Longitude = ${long}`);
            return;
        }

        // Normalize longitude to be within -180 to 180
        long = normalizeLongitude(long);

        return convertCoordinate(lat, long);
    };

    if (decimalCoordinates.length === 2 && isValidNumber(decimalCoordinates[0]) && isValidNumber(decimalCoordinates[1])) {
        const [lat, long] = decimalCoordinates;
        return processPair([lat, long], 0);
    }

    if (decimalCoordinates.length > 0 && Array.isArray(decimalCoordinates[0])) {
        // Process each coordinate pair
        return decimalCoordinates.map((coords, index) => {
            if (Array.isArray(coords) && coords.length === 2) {
                return processPair(coords, index);
            } else {
                throw new Error('Each coordinate pair must be an array of two elements [lat, long].');
            }
        }).join('\n');  // Join the coordinates with new lines for polygon
    }

    throw new Error('Invalid input format. Please provide an array of coordinates.');
}


export const validateForm = (formData) => {

    const errors = {};
    const requiredFields = [
        'coordinates',
        'warningNumber',
        'year',
        'warningType',
        'agencyResponsibleForProduction',
        'navwarnTypeGeneral',
        'navWarnCategory',
        'navwarnTypeDetails',
        'information',
        'generalAreaName',
        'chartNumber',
    ];

    let isFormValid = true;

    requiredFields.forEach(field => {
        if (!formData[field] || (Array.isArray(formData[field]) && formData[field].length === 0)) {
            errors[field] = `${field.replace(/([A-Z])/g, ' $1')} is required.`;
            isFormValid = false;
        }
    });

    return { errors, isFormValid };
};

function cleanArray(arr) {
    return arr.filter(value => value !== undefined && value !== null && value !== '' && value !== 0 && value !== " ");
}

export const goToExtend = (coordinates, geometryType, hightLightSelectedFeature, olMap) => {
    var myGeometry;
    const coordinateArray = coordinates.split(' ').map(Number);
    const cleanedCoordinates = cleanArray(coordinateArray);
    if (geometryType === 'Line') {
        const coordinatesArr = [];
        for (let i = 0; i < cleanedCoordinates.length; i += 2) {
            coordinatesArr.push([cleanedCoordinates[i], cleanedCoordinates[i + 1]]);
        }
        const nestedCoordinates = coordinatesArr.filter(
            (coord) => coord.every((val) => val !== 0)
        );
        coordinates = nestedCoordinates;
        myGeometry = 'LineString';

    } else if (geometryType === 'Polygon') {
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
        properties: ''
    };
    hightLightSelectedFeature(olMap, geojsonPoint);
}
