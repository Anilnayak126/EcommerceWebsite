// src/store.js
import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import {thunk} from 'redux-thunk';
import { productListReducers, productDetailsReducers } from './reducers/productReducers';
import { userLoginReducers, userSignupReducers } from './reducers/userReducer';
import { cartReducer } from './reducers/cartReducers'; // Import cart reducer
import { offerProductsReducer } from './reducers/OffersReducer';
import paymentReducer from './reducers/paymentReducer';

const userInfoFromStorage = localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : null;

const initialState = {
    userLogin: { userInfo: userInfoFromStorage },
};

const reducer = combineReducers({
    productsList: productListReducers,
    productDetails: productDetailsReducers,
    userLogin: userLoginReducers,
    userSignup: userSignupReducers,
    cart: cartReducer,  
    offerProducts : offerProductsReducer,
    payment: paymentReducer,
});

const middleware = [thunk];
const composeEnhancers =
    import.meta.env.DEV &&
    typeof window !== 'undefined' &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        : compose;

const store = createStore(
    reducer,
    initialState,
    composeEnhancers(applyMiddleware(...middleware))
);

export default store;
