import {Colors} from '@/common';
import React from 'react';
import {MaterialCommunityIcon} from '../common/commonIcon';

const SaveIcon = () => {
    return (
        <MaterialCommunityIcon
            size={24}
            color={Colors.white}
            iconName="content-save-edit"
        />
    );
};

export default React.memo(SaveIcon);
