import {Colors, Spacing} from '@/common';
import React, {FC, useState} from 'react';
import {View, StyleSheet} from 'react-native';

interface Props {
    backgroundColor?: string;
    strokeColor?: string;
    // [key: string]: any;
    type:
    | 'filler'
    | 'first'
    | 'middle'
    | 'last';
}

/*
const Horizontal: FC<Props> = ({
    backgroundColor = Colors.primary[600],
    height = 1,
}) => {
    return (
        <View
            style={[
                styles.horizontal,
                {
                    height,
                    backgroundColor,
                },
            ]}
        />
    );
};

const Vertical: FC<Props> = ({
    backgroundColor = Colors.primary[600],
    width = 1,
}) => {
    return (
        <View
            style={[
                styles.vertical,
                {
                    width,
                    backgroundColor,
                },
            ]}
        />
    );
};
*/

// const Line: FC<Props> & {Horizontal} & {Vertical} = (props) => (
    // <Horizontal {...props} />
// );

// Line.Horizontal = Horizontal;
// Line.Vertical = Vertical;
//{type, width, height, backgroundColor = 'white', strokeColor = 'white'}

const TreeImage: FC<Props> = (props) => {
    const {type, backgroundColor = 'transparent', strokeColor = Colors.border2} = props

    const [centerX, setCenterX] = useState(0)
    const [centerY, setCenterY] = useState(0)

    const handleLayout = (event) => {
        const {x, y, width, height} = event.nativeEvent.layout
        // console.log('hungdq layout', `${x} - ${y} - ${width} - ${height}`)
        setCenterX(width / 2.0)
        setCenterY(height / 2.0)
    }

    const renderFiller = () => {
        return (
            <View 
                style={[styles.container, {backgroundColor: backgroundColor}]}
                onLayout={handleLayout}
                >
                <View style={{
                        height: '100%',
                        position: 'absolute',
                        left: centerX,
                        borderLeftWidth: 2,
                        borderLeftColor: strokeColor
                    }}/>
            </View>
        )
    }

    const renderLast = () => {
        return (
            <View style={[styles.container, {backgroundColor: backgroundColor}]}
                onLayout={handleLayout}>
                <View style={{
                        position: 'absolute',
                        left: centerX,
                        bottom: centerY,
                        top: 0,
                        right: 0,
                        borderLeftWidth: 2,
                        borderLeftColor: strokeColor,
                        borderBottomWidth: 2,
                        borderBottomColor: strokeColor,
                        borderBottomLeftRadius: 8,
                    }}/>
            </View>
        )
    }

    const renderMiddle = () => {
        return (
            <View 
                style={[styles.container, {backgroundColor: backgroundColor}]}
                onLayout={handleLayout}
                >
                <View style={{
                        height: '100%',
                        position: 'absolute',
                        left: centerX,
                        borderLeftWidth: 2,
                        borderLeftColor: strokeColor
                    }}/>
                <View style={{
                        position: 'absolute',
                        left: centerX,
                        bottom: centerY,
                        top: 0,
                        right: 0,
                        borderLeftWidth: 2,
                        borderLeftColor: strokeColor,
                        borderBottomWidth: 2,
                        borderBottomColor: strokeColor,
                        borderBottomLeftRadius: 8,
                    }}/>
            </View>
        )
    }

    switch (type) {
        case 'filler':
            return renderFiller()
        case 'last':
            return renderLast()
        case 'middle':
            return renderMiddle()
        default:
            return renderFiller()
    }
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    borderWidth: {
        borderWidth: 2,
    },
    borderWidthLeft: {
        borderLeftWidth: 2,
    }
});

// const styles = { 
    // horizontal: {width: '100%', marginVertical: Spacing[1]},
    // vertical: {height: '100%', marginVertical: Spacing[1]},
// };

export {TreeImage};

export default TreeImage;
