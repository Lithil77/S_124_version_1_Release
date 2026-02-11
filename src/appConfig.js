// Geoserver and API URLs based on environment
export const S124NavWarnGeoserverUrl = import.meta.env.VITE_GEOSERVER_URL;
export const S124NavigationalwarningsAPIUrl = import.meta.env.VITE_API_URL;
export const nodeServerUrl = import.meta.env.VITE_NODE_SERVER_URL;
export const AuthenticationURL = import.meta.env.VITE_AUTH_URL;
export const GebcoUrl = import.meta.env.VITE_GEBCO_URL;
export const BingMapKey = import.meta.env.VITE_BINGMAPKEY;
export const GeoserverBaseURL = `${S124NavWarnGeoserverUrl}/geoserver/NC_S100ws/wms`;

export const dashBoardApiUrl = 'http://14.142.106.210:8080';

// Layer Names
export const S1412windLayer = 'S-1412';
export const S124NavWarningGroupLayer = 'S-124_Navigational_Warnings';
export const S124Navarea = 'S-124_NavAreas';
export const S124NavWarningLocalAreaLayer = 'S-124_Navigational_LocalAreas';
export const S124NavWarningENCLayer = 'S124_Navigational_Warnings_ENC';

// API Endpoints
export const S124NavigationalwarningsAPIs = {
  //Usermanagement API's Start here
  //PUT api's
  "updateUser": `${S124NavigationalwarningsAPIUrl}/user`,
  "updateRole": `${S124NavigationalwarningsAPIUrl}/user/roles`,
  //POST api's
  "userValidate": `${S124NavigationalwarningsAPIUrl}/user/validate`,
  "createRole": `${S124NavigationalwarningsAPIUrl}/user/role`,
  "resetPassword": `${S124NavigationalwarningsAPIUrl}/user/reset-password`,
  "registerUser": `${S124NavigationalwarningsAPIUrl}/user/register-user`,
  "createUser": `${S124NavigationalwarningsAPIUrl}/user/register-user`,
  "LoginUser": `${S124NavigationalwarningsAPIUrl}/user/login`,
  "forgotPassword": `${S124NavigationalwarningsAPIUrl}/user/forgot-password`,
  "changePassword": `${S124NavigationalwarningsAPIUrl}/user/change-password`,
  //GET api's
  "getAllUsers": `${S124NavigationalwarningsAPIUrl}/user`,
  "getAllRoles": `${S124NavigationalwarningsAPIUrl}/user/roles`,
  //DELETE api's
  "deleteUser": `${S124NavigationalwarningsAPIUrl}/users`,
  "deleteRole": `${S124NavigationalwarningsAPIUrl}/user/role`,
 
//Local Areas API's Start Here
  //PUT api's
  "updateLocalArea": `${S124NavigationalwarningsAPIUrl}/localareas`,
  //POST api's
  "addLocalArea": `${S124NavigationalwarningsAPIUrl}/localarea`,
  "importLocalAreas": (format) => `${S124NavigationalwarningsAPIUrl}/localarea/import/${format}`,
  //GET api's
  "getAllLocalAreas": `${S124NavigationalwarningsAPIUrl}/localareas`,
  //DELETE api's
  "deleteLocalArea": `${S124NavigationalwarningsAPIUrl}/localarea`,
  
  //Warning Templates API's Start Here
  //PUT api's
  "updateTemplate": `${S124NavigationalwarningsAPIUrl}/templates`,
  //POST api's
  "createTemplate": `${S124NavigationalwarningsAPIUrl}/template`,
  //GET api's
  "getAllTemplates": `${S124NavigationalwarningsAPIUrl}/templates`,
  //DELETE api's
  "deleteTemplate": `${S124NavigationalwarningsAPIUrl}/template`,
  
   //Navigational Warning API's Start Here
  //PUT api's
  "s124NavWarningFormUpdate": `${S124NavigationalwarningsAPIUrl}/S-124`,
  "updateFeatureCatalogue": `${S124NavigationalwarningsAPIUrl}/S-124/import/feature-catalouges`,
  //POST api's
  "createS124NavigationalWarning": `${S124NavigationalwarningsAPIUrl}/S-124`,
  "productFilter_WarningSearch": `${S124NavigationalwarningsAPIUrl}/S-124/search`,
  "importFeatureCatalogue": `${S124NavigationalwarningsAPIUrl}/S-124/import/feature-catalouge`,
  "attributeQuerySearch": `${S124NavigationalwarningsAPIUrl}/S-124/attribute-query`,
  "navigationalWarningStatus": `${S124NavigationalwarningsAPIUrl}/S-124/approve-navigational-warnings`,
  //GET api's
  "getS124NavWarnDetails": `${S124NavigationalwarningsAPIUrl}/S-124`,
  "getAllNavigationalWarnings": `${S124NavigationalwarningsAPIUrl}/S-124`,
  "S124NavWarnNextWarningnumber": `${S124NavigationalwarningsAPIUrl}/S-124/warning-number`,
  "S124NavWarnRelation": `${S124NavigationalwarningsAPIUrl}/S-124/warning-information`,
  "productFilter_WarningTypes": `${S124NavigationalwarningsAPIUrl}/S-124/unique-values/warningType`,
  "productFilter_MessageTypes": `${S124NavigationalwarningsAPIUrl}/S-124/unique-values/messageType`,
  "productFilter_WarningNumbers": `${S124NavigationalwarningsAPIUrl}/S-124/unique-values/warningNumber`,
  "productFilter_Years": `${S124NavigationalwarningsAPIUrl}/S-124/unique-values/year`,
  "getAllfeatureCatalogueLogs": `${S124NavigationalwarningsAPIUrl}/S-124/logs/feature-catalogue`,
  "exportfiles": (id, format) => `${S124NavigationalwarningsAPIUrl}/S-124/export/${id}/${format}`,
  "navWarning_Enums": `${S124NavigationalwarningsAPIUrl}/S-124/enums`,
  "getWarningTypes": `${S124NavigationalwarningsAPIUrl}/S-124/details/warning_type`,
  "getTypeDetails": `${S124NavigationalwarningsAPIUrl}/S-124/details/type_details`,
  "getGeneralTypes": `${S124NavigationalwarningsAPIUrl}/S-124/details/general_type`,
  "getCategories": `${S124NavigationalwarningsAPIUrl}/S-124/details/category`,
  "getRelations": `${S124NavigationalwarningsAPIUrl}/S-124/details/relation`,
  "S124MessageId": (attribute) => `${S124NavigationalwarningsAPIUrl}/S-124/unique-values/${attribute}`,
  "attributeQueryComboBoxList": `${S124NavigationalwarningsAPIUrl}/S-124`,
  //DELETE api's
  "deleteS124NavigationalWarning": `${S124NavigationalwarningsAPIUrl}/S-124`,
};

// Local Areas
export const Local_Areas = ['Area', 'Visinity'];
