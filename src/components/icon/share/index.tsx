import {Colors} from '@/common';
import React from 'react';
import {MaterialCommunityIcon} from '../common/commonIcon';

const ShareIcon = () => {
    return (
        <MaterialCommunityIcon
            size={20}
            color={Colors.white}
            iconName="share"
        />
    );
};

export default React.memo(ShareIcon);
