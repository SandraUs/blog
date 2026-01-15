import { forwardRef } from 'react';
import PropTypes from 'prop-types'
import styled from 'styled-components';

// eslint-disable-next-line no-unused-vars
const InputContainer = forwardRef(({ className, width, ...props }, ref) => {
	return <input className={className} {...props} ref={ref} />;
});

export const Input = styled(InputContainer)`
	width: ${({ width = '100%'}) => width};
	height: 40px;
	margin: 0 0 10px;
	padding: 18px;
	border: 1px solid #000;
`;

Input.propTypes = {
	width: PropTypes.string,
}
