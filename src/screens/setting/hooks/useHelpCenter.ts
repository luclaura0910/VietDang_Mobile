import {useEffect, useState} from 'react';
import {getAllCustomerDetail} from '../helpers';

const useHelpCenter = () => {
    const [listHelpCenter, setListHelpCenter] = useState<any>([]);

    useEffect(() => {
        getAllCustomerDetail().then((list: any) => {
            if(!list?.length) return;
            setListHelpCenter(list);
        });
    }, []);

    return {listHelpCenter};
};

export default useHelpCenter;
