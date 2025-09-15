import {extendTheme} from 'native-base';
import {Dimensions} from 'react-native';
import {ColorTheme, CompTheme} from '../themes';

const {width, height} = Dimensions.get('window');

const themesApplication = extendTheme({
    config: {
        initialColorMode: 'light',
        useSystemColorMode: false,
    },
    colors: ColorTheme,
    components: CompTheme,
});

const {
    colors,
    sizes,
    space,
    shadows,
    opacity,
    fontConfig,
    fontSizes,
    fontWeights,
    fonts,
    letterSpacings,
    lineHeights,
    radii,
} = themesApplication;

export {
    themesApplication,
    colors as Colors,
    sizes as Sizes,
    space as Spacing,
    shadows as Shadows,
    opacity as Opacity,
    fontConfig as FontConfig,
    fontSizes as FontSizes,
    fontWeights as FontWeights,
    fonts as Fonts,
    letterSpacings as LetterSpacings,
    lineHeights as LineHeights,
    radii as Radius,
    width as WidthScreen,
    height as HeightScreen,
};
