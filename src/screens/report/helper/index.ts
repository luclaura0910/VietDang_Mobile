import {axiosInstance} from '@/core';

export const syncDebtCustomer = (fromDate, toDate) => {
    return axiosInstance.get(
        `s1/synchrized-debt-customer?frDate=${fromDate}&toDate=${toDate}`,
    );
};
