import React, { useEffect, useRef, useState } from 'react'
import { Card, Table } from 'react-bootstrap'
import axios from 'axios';
import $ from 'jquery';
import { S124NavigationalwarningsAPIs } from '../../../../../appConfig';

function Relation() {

    const dataTableRef = useRef(null);
    const staticTableref = useRef(null);
    const [templateData, setTemplateData] = useState([]);
    const pollingInterval = useRef(null);
    useEffect(() => {
        fetchAllRelationData();
        return () => {
            if (pollingInterval.current) {
                clearInterval(pollingInterval.current);
            }
        };
    }, []);

    useEffect(() => {
        if (staticTableref.current) {
            const columns = [
                { title: 'Id', className: 'text-center w-10', data: 'id' },
                { title: 'General Type', className: 'text-start w-30', data: 'general_type' },
                { title: 'Category', className: 'text-start w-30', data: 'category' },
                { title: 'Type Details', className: 'text-start w-30', data: 'type_details' },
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

  
    const fetchAllRelationData = async () => {
        try {
            const response = await axios.get(`${S124NavigationalwarningsAPIs.getRelations}`);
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
            pollingInterval.current = setInterval(fetchAllRelationData, 5000);
        }
    };
    return (
        <>
            <Card>
                <Card.Body className='p-2'>
                    <Table responsive bordered striped className='mb-0 w-100' ref={staticTableref}>
                        <thead>
                            <tr>
                                <th className='text-center w-10'>id</th>
                                <th className='text-start w-30'>General Type</th>
                                <th className='text-start w-30'>Category</th>
                                <th className='text-start w-30'>Type Details</th>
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

export default Relation;