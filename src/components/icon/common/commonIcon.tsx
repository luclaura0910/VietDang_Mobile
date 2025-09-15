/* eslint-disable react/display-name */
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {IconProps} from 'react-native-vector-icons/Icon';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import {ViewStyle, TextStyle} from 'react-native';
import React from 'react';

type Props = Omit<
  IconProps & {
    style?: ViewStyle | TextStyle;
    iconName: string;
  },
  'name'
>;

export const AntDesignIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <AntDesign style={style} size={size} name={iconName} color={color} />
  ),
);

export const FontAwesomeIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <FontAwesome5 style={style} size={size} name={iconName} color={color} />
  ),
);

export const FontAwesomeNewIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <FontAwesome style={style} size={size} name={iconName} color={color} />
  ),
);

export const EvilIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <EvilIcons style={style} size={size} name={iconName} color={color} />
  ),
);

export const EntypoIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <Entypo style={style} size={size} name={iconName} color={color} />
  ),
);

export const FontistoIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <Fontisto style={style} size={size} name={iconName} color={color} />
  ),
);

export const OcticonIcons: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <Octicons style={style} size={size} name={iconName} color={color} />
  ),
);

export const IonIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color, ...props}) => (
    <Ionicons
      style={style}
      size={size}
      name={iconName}
      color={color}
      {...props}
    />
  ),
);

export const MaterialIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <MaterialIcons style={style} size={size} name={iconName} color={color} />
  ),
);

export const FeatherIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <Feather style={style} size={size} name={iconName} color={color} />
  ),
);

export const MaterialCommunityIcon: React.FC<Props> = React.memo(
  ({style, size, iconName, color}) => (
    <MaterialCommunityIcons
      style={style}
      size={size}
      name={iconName}
      color={color}
    />
  ),
);

export default {
  EvilIcon,
  AntDesignIcon,
  FontAwesomeIcon,
  EntypoIcon,
  FontistoIcon,
  MaterialIcon,
  OcticonIcons,
  FeatherIcon,
  IonIcon,
};
