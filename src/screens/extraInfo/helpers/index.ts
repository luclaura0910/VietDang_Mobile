import {axiosInstance} from '@/core';

export const getPageContent = () => {
    axiosInstance.get('page-content').then((response) => {
        console.log(response);
    });
};
