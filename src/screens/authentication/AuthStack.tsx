import {horizontalAnimation} from '@/common';
import {selectAuthState} from '@/ducks';
import React, {useMemo} from 'react';
import {useSelector} from 'react-redux';
import StackConfigs, {Stack} from './configs/StackConfigs';
import {AuthState} from '@/ducks';

const AuthStack = () => {
    const authState = useSelector(selectAuthState);

    const stateScreen = useMemo(() => {
        return StackConfigs[authState] || StackConfigs[AuthState.LOGIN];
    }, [authState]);

    return (
        <Stack.Navigator
            screenOptions={{
                ...horizontalAnimation,
                animationEnabled: false,
                headerShown: false,
                headerMode: 'screen',
            }}
        >
            {stateScreen}
        </Stack.Navigator>
    );
};

export default AuthStack;
