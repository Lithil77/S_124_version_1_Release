import React, { useRef, useEffect } from 'react';
import { Container, Row, Col} from 'react-bootstrap';
import Sidebar from './components/Sidebar';
import SearchBox from './components/SearchBox';
import ContentView from './components/ContentView';
import { useLocation } from 'react-router-dom';
import './HelpManual.css'
function HelpManual() {

    const { pathname } = useLocation();
    const topRef = useRef(null);
    const mainContentRef = useRef(null);
    const scrollButtonRef = useRef(null);

    const handleScroll = () => {
        if (mainContentRef.current) {
            const scrollTop = mainContentRef.current.scrollTop;
            const contentHeight = mainContentRef.current.scrollHeight;
            const clientHeight = mainContentRef.current.clientHeight;

            if (scrollTop > 0 && contentHeight > clientHeight) {
                scrollButtonRef.current.classList.add('show');
            } else {
                scrollButtonRef.current.classList.remove('show');
            }
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            if (topRef.current) {
                topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            if (mainContentRef.current) {
                mainContentRef.current.scrollTop = 0;
            }
        }, 100);
        return () => clearTimeout(timer);
    }, [pathname]);

    useEffect(() => {
        if (mainContentRef.current) {
            mainContentRef.current.addEventListener('scroll', handleScroll);
        }

        return () => {
            if (mainContentRef.current) {
                mainContentRef.current.removeEventListener('scroll', handleScroll);
            }
        };
    }, []);

    const scrollToTop = () => {
        if (mainContentRef.current) {
            mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <Container fluid className="p-0">
            <Row className="g-0">
                <Col md={3} className="p-3 left_tab_height_new sidebar-container">
                    <h3>S-124 Navigational Warnings Help</h3>
                    <Sidebar />
                </Col>
                <Col
                    md={9}
                    className="p-4 right_tab_height_new main-content"
                    ref={mainContentRef}
                >
                    <div ref={topRef}>
                        <SearchBox />
                        <ContentView />
                    </div>
                    <button
                        ref={scrollButtonRef}
                        className="scroll-to-top-btn"
                        onClick={scrollToTop}
                        title="Go to top"
                    >
                        <i className="bi bi-arrow-up" />
                    </button>
                </Col>
            </Row>
        </Container>
    );
}

export default HelpManual;
