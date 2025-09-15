import {Colors} from '@/common';
import React from 'react';
import {MaterialCommunityIcon} from '../common/commonIcon';

const CheckIcon = () => {
    return (
        <MaterialCommunityIcon
            size={20}
            color={Colors.white}
            iconName="check-bold"
        />
    );
};

export default React.memo(CheckIcon);
