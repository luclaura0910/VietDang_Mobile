import {Colors} from '@/common';
import React from 'react';
import {MaterialCommunityIcon} from '../common/commonIcon';

const SendIcon = () => {
    return (
        <MaterialCommunityIcon size={20} color={Colors.white} iconName="send" />
    );
};

export default React.memo(SendIcon);
