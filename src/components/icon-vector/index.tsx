const IconTypes = {
    AntDesign: require('react-native-vector-icons/AntDesign').default,
    Entypo: require('react-native-vector-icons/Entypo').default,
    EvilIcons: require('react-native-vector-icons/EvilIcons').default,
    Feather: require('react-native-vector-icons/Feather').default,
    FontAwesome: require('react-native-vector-icons/FontAwesome').default,
    FontAwesome5: require('react-native-vector-icons/FontAwesome5').default,
    FontAwesome6: require('react-native-vector-icons/FontAwesome6').default,
    Fontisto: require('react-native-vector-icons/Fontisto').default,
    Foundation: require('react-native-vector-icons/Foundation').default,
    Ionicons: require('react-native-vector-icons/Ionicons').default,
    MaterialIcons: require('react-native-vector-icons/MaterialIcons').default,
    MaterialCommunityIcons:
        require('react-native-vector-icons/MaterialCommunityIcons').default,
    Octicons: require('react-native-vector-icons/Octicons').default,
    Zocial: require('react-native-vector-icons/Zocial').default,
    SimpleLineIcons: require('react-native-vector-icons/SimpleLineIcons')
        .default,
}

import React, {
    forwardRef,
    ForwardRefRenderFunction,
    memo,
    useImperativeHandle,
    useMemo,
    useRef,
} from 'react'
import {IconProps} from 'react-native-vector-icons/Icon'

export type IconType = keyof typeof IconTypes

interface Props {
    type?: IconType
}

const IconVectorComp: ForwardRefRenderFunction<any, Props & IconProps> = (
    {type = 'MaterialCommunityIcons', name, size = 30, ...props},
    ref,
) => {
    const refIcon = useRef(null)

    useImperativeHandle(ref, () => refIcon.current)

    const IconComponent = useMemo(() => IconTypes[type], [type])

    return (
        <IconComponent
            hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
            ref={refIcon}
            name={name}
            type={type}
            size={size}
            {...props}
        />
    )
}

export const IconVector = memo(forwardRef(IconVectorComp))
