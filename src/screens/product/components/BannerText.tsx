import React, {memo} from 'react';
import Svg, {G, Path, Text} from 'react-native-svg';

const BannerText = ({text, ...props}) => {
    return (
        <Svg
            width="44"
            height="52"
            viewBox="0 0 44 52"
            preserveAspectRatio="xMidYMid meet"
            {...props}
        >
            <G
                transform="translate(0,52) scale(0.1,-0.1)"
                fill="#ff0000"
                stroke="none"
            >
                <Path d="M72 510 c-43 -10 -52 -19 -63 -66 -12 -53 -11 -346 1 -378 12 -31 40 -34 65 -6 27 30 60 25 96 -15 18 -19 40 -35 49 -35 9 0 31 16 49 35 36 40 69 45 96 15 26 -28 53 -25 66 8 15 38 8 380 -9 409 -7 12 -29 27 -50 33 -43 11 -251 12 -300 0z" />
            </G>
            <Text
                x="5%"
                y="50%"
                dominant-baseline="middle"
                text-anchor="middle"
                fill={'white'}
                fontWeight={'bold'}
                fontSize={14}
            >
                {text}
            </Text>
        </Svg>
    );
};

export default memo(BannerText);
