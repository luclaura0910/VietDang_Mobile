import {axiosInstance} from '@/core';

export const getDetailPano = (panoId: number) => {
    return new Promise((resolve) => {
        axiosInstance
            .get(`promotion-campaign-pano/${panoId}`)
            .then(({response}) => resolve(response))
            .catch(() => {});
    });
};
