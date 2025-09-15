import {Colors} from '@/common';
import React from 'react';
import {MaterialIcon} from '../common/commonIcon';

const CreateIcon = () => {
    return (
        <MaterialIcon
            color={Colors.white}
            iconName="add-circle-outline"
            size={24}
        />
    );
};

export default React.memo(CreateIcon);
