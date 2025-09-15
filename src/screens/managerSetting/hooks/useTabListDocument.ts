import {ORDER_STATUS} from '../types';

const {SentBaoGia} = ORDER_STATUS;

const useTabListDocument = (listData) => {
    return {
        listWait:
            listData?.filter?.((item) => item.orderStatus === SentBaoGia) || [],
        listDone: listData,
    };
};

export default useTabListDocument;
