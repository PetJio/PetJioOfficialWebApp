import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../stores/api';

export const getPlans = createAsyncThunk('allPlans', async (user_input, { rejectWithValue }) => {
    try {
        const response = await api.post(`/user/plan`, user_input);
        if (response?.data?.status_code === 200) {
            return response?.data;
        } else {
            return rejectWithValue(response);
        }
    } catch (error) {
        return rejectWithValue(error);
    }
});

export const paymentInitiation = createAsyncThunk(
    'paymentInitiation',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/payment/initiate-payment`, user_input);
            if (response?.data?.status_code === 201) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const stripePaymentInitiation = createAsyncThunk(
    'stripePaymentInitiation',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/payment/stripe-payment-intent`, user_input);
            if (response?.data?.status_code === 201) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const walletUpdate = createAsyncThunk(
    'walletUpdate',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/payment/wallet-update`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const walletUpdateFailed = createAsyncThunk(
    'walletUpdateFailed',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/payment/transaction-failed`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const getWallet = createAsyncThunk('getWallet', async (user_input, { rejectWithValue }) => {
    try {
        const response = await api.post(`/user/payment/wallet`, user_input);
        if (response?.data?.status_code === 200) {
            return response?.data;
        } else {
            return rejectWithValue(response);
        }
    } catch (error) {
        return rejectWithValue(error);
    }
});

export const transactionHistory = createAsyncThunk(
    'transactionHistory',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/payment/transaction-details`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const transactionHistory1 = createAsyncThunk(
    'transactionHistory1',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/payment/transaction-details`, user_input);
            if (response?.data?.status_code === 200) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const addBillingAddress = createAsyncThunk(
    'addBillingAddress',
    async (user_input, { rejectWithValue }) => {
        try {
            const response = await api.post(`/user/address/create`, user_input);
            if (response?.data?.status_code === 201) {
                return response?.data;
            } else {
                return rejectWithValue(response);
            }
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);
export const deductWallet = createAsyncThunk('deductWallet', async (_, { rejectWithValue }) => {
    try {
        const response = await api.get(`user/payment/wallet-deduct`);
        if (response?.data?.status_code === 200) {
            return response?.data;
        } else {
            return rejectWithValue(response);
        }
    } catch (error) {
        return rejectWithValue(error);
    }
});

const initialState = {
    message: null,
    error: null,
    loading: false,
    planListData: [],
    paymentInitiationData: [],
    stripeInitiationData: '',
    walletUpdateData: '',
    walletUpdateFailedData: '',
    walletData: '',
    transactionHistoryData: '',
    billingAddressData: '',
    deductWalletData: '',
    transactionHistoryData1: '',
};

const PlansSlice = createSlice({
    name: 'plans',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPlans.pending, (state) => {
                state.loading = true;
            })
            .addCase(getPlans.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.planListData = payload;
                state.error = false;
            })
            .addCase(getPlans.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(paymentInitiation.pending, (state) => {
                state.loading = true;
            })
            .addCase(paymentInitiation.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.paymentInitiationData = payload;
                state.error = false;
            })
            .addCase(paymentInitiation.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(stripePaymentInitiation.pending, (state) => {
                state.loading = true;
            })
            .addCase(stripePaymentInitiation.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.stripeInitiationData = payload;
                state.error = false;
            })
            .addCase(stripePaymentInitiation.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(walletUpdate.pending, (state) => {
                state.loading = true;
            })
            .addCase(walletUpdate.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.walletUpdateData = payload;
                state.error = false;
            })
            .addCase(walletUpdate.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(walletUpdateFailed.pending, (state) => {
                state.loading = true;
            })
            .addCase(walletUpdateFailed.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.walletUpdateFailedData = payload;
                state.error = false;
            })
            .addCase(walletUpdateFailed.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(getWallet.pending, (state) => {
                state.loading = true;
            })
            .addCase(getWallet.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.walletData = payload;
                state.error = false;
            })
            .addCase(getWallet.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(transactionHistory.pending, (state) => {
                state.loading = true;
            })
            .addCase(transactionHistory.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.transactionHistoryData = payload;
                state.error = false;
            })
            .addCase(transactionHistory.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(addBillingAddress.pending, (state) => {
                state.loading = true;
            })
            .addCase(addBillingAddress.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.billingAddressData = payload;
                state.error = false;
            })
            .addCase(addBillingAddress.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(deductWallet.pending, (state) => {
                state.loading = false;
            })
            .addCase(deductWallet.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.walletData = payload;
                state.error = false;
            })
            .addCase(deductWallet.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            })
            .addCase(transactionHistory1.pending, (state) => {
                state.loading = true;
            })
            .addCase(transactionHistory1.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.transactionHistoryData1 = payload;
                state.error = false;
            })
            .addCase(transactionHistory1.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload;
            });
    },
});

export default PlansSlice.reducer;
