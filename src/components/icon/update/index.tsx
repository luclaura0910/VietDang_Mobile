/* eslint-disable react/display-name */
import {Colors} from '@/common';
import React from 'react';
import {FeatherIcon} from '../common/commonIcon';

const UpdateIcon = React.memo(() => {
    return <FeatherIcon color={Colors.white} iconName="edit" size={22} />;
});

export default React.memo(UpdateIcon);
