// actions/paymentActions.js
import axios from 'axios';
import { buildApiUrl } from '../utils/api';

export const initiatePayPalPayment = (amount) => async (dispatch) => {
    try {
        const response = await axios.post(buildApiUrl('/api/paypal/payment/'), { amount });
        dispatch({ type: 'PAYPAL_PAYMENT_INITIATED', payload: response.data });
        return response.data; 
    } catch (error) {
        console.error('Error initiating PayPal payment:', error);
        dispatch({ type: 'PAYPAL_PAYMENT_FAILED', payload: error.response.data });
    }
};
