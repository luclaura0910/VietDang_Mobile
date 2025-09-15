import {Colors} from '@/common';
import React from 'react';
import {MaterialCommunityIcon} from '../common/commonIcon';

const EditIcon = () => {
    return (
        <MaterialCommunityIcon
            size={24}
            color={Colors.white}
            iconName="account-edit"
        />
    );
};

export default React.memo(EditIcon);
