import {Toast} from 'native-base';
import {InterfaceToastProps} from 'native-base/lib/typescript/components/composites/Toast';
import React from 'react';
import ToastRN from './ToastRN';
import {PropsAlert} from './types';

const DEFAULT_DURATION = 3000;

const showToast = ({
    duration = DEFAULT_DURATION,
    placement = 'top',
    ...props
}: InterfaceToastProps & PropsAlert) => {
    Toast.show({
        duration,
        placement,
        render: ({id}) => <ToastRN id={id} {...props} />,
    });
};

export {showToast};
