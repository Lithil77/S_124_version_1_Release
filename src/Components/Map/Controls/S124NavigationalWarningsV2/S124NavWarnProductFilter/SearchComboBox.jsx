import React from 'react';
import { Form, FloatingLabel } from 'react-bootstrap';
import { Hint, Typeahead } from 'react-bootstrap-typeahead';
import 'react-bootstrap-typeahead/css/Typeahead.bs5.css';

const CustomComboBox = ({
    id,
    label,
    options,
    placeholder,
    selected,
    onChange,
    labelKey = 'label',
    ...rest
}) => {
    return (
        <Typeahead
            clearButton
            id={id}
            onChange={onChange}
            options={options}
            placeholder={placeholder}
            labelKey={labelKey}
            renderInput={({ inputRef, referenceElementRef, ...inputProps }) => (
                <Hint>
                    <FloatingLabel controlId={id} label={label}>
                        <Form.Control
                            {...inputProps}
                            ref={(node) => {
                                inputRef(node);
                                referenceElementRef(node);
                            }}
                        />
                    </FloatingLabel>
                </Hint>
            )}
            selected={selected}
            {...rest}
        />
    );
};

export default CustomComboBox;
