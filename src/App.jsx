import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { OLMapProvider } from './Contexts/OlMapContext.jsx';
import { UtilityProvider } from './Contexts/UtilityContext.jsx';
import { ColorProvider } from './Contexts/ColorContext.jsx';
import './index.css';
import { ProductFilterProvider } from './Contexts/ProductFilterContext.jsx';
import { RTZFileProvider } from './Contexts/RTZFileContext.jsx';
import OlMapPreviewProvider from './Components/utils/MapPreview/MapPreviewContext.jsx';
import OlMap from './Components/Map/Controls/OlMap/OlMap';
import Home from './Components/Map/Controls/Home/Home';
import ZoomIn from './Components/Map/Controls/ZoomIn/ZoomIn';
import ZoomOut from './Components/Map/Controls/ZoomOut/ZoomOut';
import MousePosition from './Components/Map/Controls/MousePosition/MousePosition';
import Scale from './Components/Map/Controls/Scale/Scale';
import OverView from './Components/Map/Controls/OverView/OverView';
import BaseMaps from './Components/Map/Controls/BaseMaps/BaseMaps';
import ZoomWindow from './Components/Map/Controls/ZoomWindow/ZoomWindow';
import Measure from './Components/Map/Controls/Measure/Measure';

import FeatureInfo from './Components/Map/Controls/FeatureInfo/FeatureInfo';
import LayerSwitcher from './Components/Map/Controls/LayerSwitcher/LayerSwitcher';
import S124NavigationalWarningsV2 from './Components/Map/Controls/S124NavigationalWarningsV2/S124NavigationalWarningsV2';
import AttributeQuery from './Components/Map/Controls/AttributeQuery/AttributeQuery';
import User from './Components/General/Dashboard/Authentication/User';
import Dashboard from './Components/General/Dashboard/Dashboard';
import NetworkStatusProvider from './Utils/NetworkStatusProvider.jsx';
import HelpManual from './Components/General/Dashboard/S124NavWarn/HelpManual/HelpManual.jsx';
import { SearchProvider } from './Components/General/Dashboard/S124NavWarn/HelpManual/context/SearchContext.jsx';

function MapComponents() {
    return (
        <>
            <OlMap />
            <Home />
            <ZoomIn />
            <ZoomOut />
            <MousePosition />
            <Scale />
            <OverView />
            <BaseMaps />
            <ZoomWindow />
            <Measure />
            <FeatureInfo />
            <LayerSwitcher />
            <S124NavigationalWarningsV2 />
            <AttributeQuery />
            <User />
        </>
    );
}

function App() {
    document.title = 'S-124 Navigational Warnings';

    return (
        <>
            <NetworkStatusProvider>
                <ColorProvider>
                    <OLMapProvider>
                        <OlMapPreviewProvider>
                            <UtilityProvider>
                                <ProductFilterProvider>
                                    <RTZFileProvider>
                                        <SearchProvider>
                                            <Router basename="/">
                                                <Routes>
                                                    <Route path="/" element={<MapComponents />} />
                                                    <Route path="/mainLayout/:projectName/:projectId" element={<MapComponents />} />
                                                    <Route path="/userDashboard/:projectName/:projectId" element={<Dashboard />} />
                                                    <Route path="/helpDoc/:projectName/:projectId" element={<HelpManual />} />

                                                    <Route path="/helpDoc/:projectName/:projectId/docs/:category/:section" element={<HelpManual />} />
                                                    <Route path="/helpDoc/:projectName/:projectId/docs/:category" element={<HelpManual />} />
                                                </Routes>
                                            </Router>
                                        </SearchProvider>
                                    </RTZFileProvider>
                                </ProductFilterProvider>
                            </UtilityProvider>
                        </OlMapPreviewProvider>
                    </OLMapProvider>
                </ColorProvider>
                <ToastContainer
                    position="top-center"
                    autoClose={2000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="colored"
                />
            </NetworkStatusProvider>
        </>
    );
}

export default App;
