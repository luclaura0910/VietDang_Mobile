import {Colors} from '@/common';
import React from 'react';
import {AntDesignIcon} from '../common/commonIcon';

const LoginIcon = () => {
    return <AntDesignIcon color={Colors.white} iconName="login" size={24} />;
};

export default React.memo(LoginIcon);
