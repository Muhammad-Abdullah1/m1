import { InputAdornment } from '@material-ui/core';
import { GET_ES_SIMPLE_SEARCH } from 'graphQL/useQueryESSimpleSearch';

const payeeForm = ({ setValue }) => {
	const formFields = [
		{
			label: 'Payee Name',
			name: 'payeeName',
			renderField: 'autoComplete',
			query: GET_ES_SIMPLE_SEARCH,
			isESSearch: true,
			variables: {
				index: 'contacts_flat',
				pagination: {
					first: 50,
					keep_alive: '1micros',
				},
				search: {
					query: `*`,
					fields: ['name.keyword'],
				},
				filters: [],
			},
			getOptions: apiRes => {
				// Transform API response into options for autocomplete
				const filterData = apiRes?.data?.getESSimpleSearch?.hits.map(hit => ({
					label: hit?.name,
					value: hit,
				}));
				return filterData;
			},
			onChange: contact => {
				setValue('payeeName', contact);
				setValue('payeeAddress', contact?.primaryAddress || contact?.address1 || contact?.address2 || '');
			},
		},
		{
			label: 'Payee Address',
			name: 'payeeAddress',
			onChange: value => {
				setValue('payeeAddress', value);
			},
		},
		{
			label: 'Payment Allocation',
			name: 'paymentAllocation',
			onChange: value => {
				setValue('paymentAllocation', value);
			},
			type: 'number',
			InputProps: {
				endAdornment: <InputAdornment position="end">%</InputAdornment>,
			},
		},
		{
			label: 'Payment Amount',
			name: 'paymentAmount',
			onChange: value => {
				setValue('paymentAmount', value);
			},
			type: 'number',
			InputProps: {
				endAdornment: <InputAdornment position="end">$</InputAdornment>,
			},
		},

		// drop down menu with default option
		{
			label: 'Status',
			name: 'status',
			renderField: 'autoComplete',
			defaultOptions: [
				{ label: 'On Hold', value: 'On Hold' },
				{ label: 'Approved', value: 'Approved' },
				{ label: 'Unapproved', value: 'Unapproved' },
			],
		},
	];

	return formFields;
};

export default payeeForm;
