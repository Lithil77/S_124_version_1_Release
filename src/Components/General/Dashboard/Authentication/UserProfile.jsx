import React, { useState, useEffect, useContext } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import SignIn from './SignIn';
import SignUp from './SignUp';
import { useNavigate, useParams } from 'react-router-dom';
import ChangePassword from './ChangePassword';
import { useLocation } from "react-router-dom";
import { toast } from 'react-toastify';
import { useColor } from '../../../../Contexts/ColorContext';
import { id, name, isBuilder } from '../../../../Utils/AppDetails';
import { useUtility } from '../../../../Contexts/UtilityContext';
import { OLMapContext } from '../../../../Contexts/OlMapContext';
import CustomConfirmModel from '../../../Reusable/CustomConfirmModel';

function UserProfile() {

    const { backgroundColor, textColor, borderColor } = useColor();
    const navigate = useNavigate();
    const { projectId: routeProjectId, projectName: routerProjectName } = useParams();

    const selectedProjectId = routeProjectId === undefined ? id : routeProjectId;
    const selectedProjectName = routerProjectName === undefined ? name : routerProjectName;

    const [sessionusername, setsessionusername] = useState('');
    const [loginandRegisterBtnHandle, setLoginandRegisterBtnHandle] = useState(true);
    const [username, setusername] = useState('');
    const [getrole, setrole] = useState('');
    const [dashboardvalue, setdashboardvalue] = useState(false);
    const [Loginshow, setLoginshow] = useState(false);
    const [changepasswordshow, setChangepasswordshow] = useState(false);
    const handleChangepasswordClose = () => setChangepasswordshow(false);
    const [fullscreen, setFullscreen] = useState(true);
    const [RegistartionShow, setRegistartionShow] = useState(false);
    const handleRegistartionClose = () => setRegistartionShow(false);
    const location = useLocation();
    const [sessionShowModal, setsessionShowModal] = useState(false);
    const [sessionTimeout, setSessionTimeout] = useState(null);
    const { updates124activekey, updates124NavWarningsSideBarPanel, toggleComponent, updateUserRole } = useUtility();
    const { olMap } = useContext(OLMapContext);

    useEffect(() => {
        const storedUsername = sessionStorage.getItem('username');
        const role = sessionStorage.getItem('role');
        setrole(role);
        setusername(storedUsername);
        if (storedUsername) {

            setsessionusername(storedUsername);
            setLoginandRegisterBtnHandle(false);
            const sessionTimeoutDuration = 15 * 60 * 1000;
            const timeoutId = setTimeout(() => {
                setsessionShowModal(true);
            }, sessionTimeoutDuration);
            setSessionTimeout(timeoutId);
        }
        getDashboardPath();
    }, []);


    function handleLoginShow(breakpoint) {
        toggleComponent('default', olMap)
        setFullscreen(breakpoint);
        setLoginshow(true);
    }

    const handleRegistrationShow = () => {
        toggleComponent('default', olMap)
        setRegistartionShow(true);
    }

    const logoutclick = () => {
        if (username) {
            sessionStorage.removeItem('username');
            sessionStorage.removeItem('checkedItems');
            sessionStorage.removeItem('sessionId');
            sessionStorage.removeItem("role");
            setsessionusername('');
            setLoginandRegisterBtnHandle(true);
            updateUserRole('');
            toast.success("Successfully logged out into the application.")
            updates124activekey('listAllActiveWarns');
            updates124NavWarningsSideBarPanel(false);
            if (isBuilder) {
                navigateToHome();
            } else {
                navigateToHome();
                window.location.reload();
            }
        }
    }

    const navigateToDashboard = () => {
        if (selectedProjectName && selectedProjectId) {
            navigate(`/userDashboard/${selectedProjectName}/${selectedProjectId}`);
            window.location.reload();
        }
    }

    const changepasswordclick = () => {
        setChangepasswordshow(true);
    }

    const helpDocumentClick = () => {
        if (selectedProjectName && selectedProjectId) {
            navigate(`/helpDoc/${selectedProjectName}/${selectedProjectId}`);
            window.location.reload();
        }
    }

    const navigateToHome = () => {
        if (username || dashboardvalue) {
            navigate(`/`, { replace: true });
        }
    }

    const navigateToHelpDoc = () => {
        if (selectedProjectName && selectedProjectId) {
            navigate(`/helpDoc/${selectedProjectName}/${selectedProjectId}`);
            window.location.reload();
        } else {
            navigate('/');
        }
    };

    const pathname = location.pathname;
    const parts = pathname.split('/').filter(part => part);
    const desiredPath = '/' + parts.slice(0, 1).join('/');

    const getDashboardPath = () => {
        const currentURL = window.location.href;
        const url = new URL(currentURL);
        const path = url.pathname;
        const parts = path.split('/').filter(part => part);
        const desiredPath = '/' + parts.slice(0, 1).join('/');
        if (desiredPath === '/userDashboard') {
            setdashboardvalue(desiredPath)
        }
    }

    const handleSaveChangesClick = () => {
        const sessionTimeoutDuration = 15 * 60 * 1000;
        setsessionShowModal(false);
        const newSessionTimeout = setTimeout(() => {
            setsessionShowModal(true);
        }, sessionTimeoutDuration);

        setSessionTimeout(newSessionTimeout);
    };

    const handlesessionModalClose = () => {

        setsessionShowModal(false);
        if (location.pathname == "/userDashboard") {
            navigate('/', { replace: true });
            sessionStorage.removeItem('username');
            sessionStorage.removeItem('checkedItems');
            sessionStorage.removeItem('sessionId');
        } else {
            sessionStorage.removeItem('username');
            sessionStorage.removeItem('checkedItems');
            sessionStorage.removeItem('sessionId');
            window.location.reload();
        }
    };

    const navigateToMap = () => {
        navigate(`/mainLayout/${selectedProjectName}/${selectedProjectId}`, { replace: true });

    }

    const menuItems = [
        getrole === 'ADMINISTRATOR' && desiredPath !== "/userDashboard" && {
            key: 'dashboard',
            label: 'Settings',
            onClick: navigateToDashboard,
            iconClass: 'bi bi-gear me-1 p-1'
        },
        dashboardvalue && {
            key: 'map',
            label: 'Map',
            onClick: navigateToMap,
            iconClass: 'bi bi-layout-text-sidebar-reverse me-1 p-1'
        },
        {
            key: 'change-password',
            label: 'Change Password',
            onClick: changepasswordclick,
            iconClass: 'bi bi-pass me-1 p-1'
        },
        {
            key: 'logout',
            label: 'Logout',
            onClick: logoutclick,
            iconClass: 'bi bi-box-arrow-right me-1 p-1'
        },
        {
            key: 'Help-document',
            label: 'Help',
            onClick: helpDocumentClick,
            iconClass: 'bi bi-question-circle me-1 p-1'
        },
    ].filter(Boolean);

    const handleLoginClose = () => {
        setLoginshow(false);

    };

    return (
        <>
            <Dropdown className='w-100'>
                <Dropdown.Toggle style={{ backgroundColor, color: textColor, borderColor: borderColor, height: '40px' }} className='p-1 d-flex flex-wrap align-content-center align-items-center justify-items-center w-100 mb-3'>
                    <i className="bi bi-person-circle me-1" style={{ fontSize: '18.7px' }}></i>
                    <div>{sessionusername}</div>
                </Dropdown.Toggle>
                {loginandRegisterBtnHandle &&
                    <Dropdown.Menu>
                        <Dropdown.Item onClick={handleLoginShow} id="login-btn"><i className="bi bi-person-down me-1 p-1"></i>Login</Dropdown.Item>
                        <Dropdown.Item onClick={handleRegistrationShow} id="register-button"><i className="bi bi-person-up me-1 p-1" ></i>Register</Dropdown.Item>
                        <Dropdown.Item onClick={navigateToHelpDoc} id="register-button"><i className="bi bi-question-circle me-1 p-1" ></i>Help</Dropdown.Item>
                    </Dropdown.Menu>
                }

                {sessionusername &&
                    <Dropdown.Menu>
                        {menuItems.map(item => (
                            <Dropdown.Item key={item.key} onClick={item.onClick}>
                                <i className={item.iconClass}></i>
                                {item.label}
                            </Dropdown.Item>
                        ))}
                    </Dropdown.Menu>
                }
            </Dropdown>
            <SignIn
                show={Loginshow}
                onHide={handleLoginClose}
                fullscreen={fullscreen}
            />
            <SignUp
                show={RegistartionShow}
                onHide={handleRegistartionClose}
                fullscreen={fullscreen} />
            <ChangePassword
                show={changepasswordshow}
                onHide={handleChangepasswordClose}
                fullscreen={fullscreen} />

            <CustomConfirmModel
                show={sessionShowModal} title="Session Expired"
                content={'Your Session is expired, Are you sure want Extend your session again? '}
                onHide={handlesessionModalClose} onSaveChanges={handleSaveChangesClick} />
        </>
    );
}

export default UserProfile;


