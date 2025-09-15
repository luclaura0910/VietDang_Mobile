import {useContext} from 'react';
import {NavigationContainerRefContext} from './container';
import {INavigator} from '@/types';

function useNavigator() {
    const navigator = useContext<INavigator>(NavigationContainerRefContext);

    if (navigator === undefined) {
        throw new Error(
            "Couldn't find a navigation object. Is your component inside NavigationContainer?",
        );
    }

    return {navigator};
}

export {useNavigator};
