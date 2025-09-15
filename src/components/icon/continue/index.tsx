import {Colors} from '@/common';
import React from 'react';
import {MaterialCommunityIcon} from '../common/commonIcon';

const ContinueIcon = () => {
    return (
        <MaterialCommunityIcon
            size={24}
            color={Colors.white}
            iconName="arrow-right-circle"
        />
    );
};

export default React.memo(ContinueIcon);
