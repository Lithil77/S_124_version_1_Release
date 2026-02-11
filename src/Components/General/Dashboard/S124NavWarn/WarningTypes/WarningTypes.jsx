import React, { useEffect, useRef, useState } from 'react'
import { Card, Table } from 'react-bootstrap'
import axios from 'axios';
import $ from 'jquery';
import { S124NavigationalwarningsAPIs } from '../../../../../appConfig';

function WarningTypes() {

    const dataTableRef = useRef(null);
    const staticTableref = useRef(null);
    const [templateData, setTemplateData] = useState([]);
    const pollingInterval = useRef(null);

    useEffect(() => {
        fetchAllWarningTypesData();
        return () => {
            // Clear the polling interval when the component unmounts
            if (pollingInterval.current) {
                clearInterval(pollingInterval.current);
            }
        };
    }, []);

    useEffect(() => {
        if (staticTableref.current) {
            const columns = [
                { title: 'Code', className: 'text-center w-5', data: 'code'},
                { title: 'Warning Type', className: 'text-start w-20', data: 'warningType' },
                { title: 'Definition', className: 'text-start w-60', data: 'definition' },
                { title: 'Remarks', className: 'text-start w-10', data: 'remarks' },
                { title: 'Alias', className: 'text-start w-5', data: 'alias' },
            ];

            if (dataTableRef.current) {
                dataTableRef.current.destroy();
            }

            const dataTable = $(staticTableref.current).DataTable({
                data: templateData,
                columns: columns,
                paging: true,
                lengthMenu: [5, 10, 25, 50],
                pageLength: 5,
                responsive: true,
            });

            dataTableRef.current = dataTable;
        }

        return () => {
            if (dataTableRef.current) {
                dataTableRef.current.destroy();
                dataTableRef.current = null;
            }
        };
    }, [templateData]);

    const fetchAllWarningTypesData = async () => {
        try {
            const response = await axios.get(`${S124NavigationalwarningsAPIs.getWarningTypes}`);
            if (response && response.data) {
                if (Array.isArray(response.data) && response.data.length > 0) {
                    setTemplateData(response.data);
                    if (pollingInterval.current) {
                        clearInterval(pollingInterval.current);
                        pollingInterval.current = null;
                    }
                } else {
                    startPolling();
                }
            }
        } catch (error) {
            startPolling();
        }
    };

    const startPolling = () => {
        if (!pollingInterval.current) {
            pollingInterval.current = setInterval(fetchAllWarningTypesData, 5000);
        }
    };
    return (
        <>
            <Card>
                <Card.Body className='p-2'>
                    <Table responsive bordered striped className='mb-0 w-100' ref={staticTableref}>
                        <thead>
                            <tr>
                                <th className='text-center w-5'>Code</th>
                                <th className='text-center w-20'>Warning Type</th>
                                <th className='text-center w-60'>Definition</th>
                                <th className='text-center w-10'>Remarks</th>
                                <th className='text-center w-5'>Alias</th>
                            </tr>
                        </thead>
                        <tbody>
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </>
    )
}

export default WarningTypes;