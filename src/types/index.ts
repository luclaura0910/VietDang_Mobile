/* eslint-disable no-unused-vars */

export * from './navigatorProps';

export interface IOrderItem {
    category?: string;
    orderId?: string;
    quantity?: number;
    status?: number;
    createOrder?: number;
    originalAmount?: number;
    listStatus?: Array<IStatusOrder>;
}

export interface IStatusOrder {
    title?: string;
    timeStamp?: number;
}

declare global {
    interface Console {
        logError: (msg: any, ...params: any[]) => void;
        logStart: (msg: any, ...params: any[]) => void;
        logWarning: (msg: any, ...params: any[]) => void;
        logSuccess: (msg: any, ...params: any[]) => void;
        logRender: (msg: any, ...params: any[]) => void;
        logInfo: (msg: any, ...params: any[]) => void;
    }
}
