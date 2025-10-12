import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  StatusBar,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';

export type IconLibrary = 'MaterialIcons' | 'Ionicons' | 'FontAwesome' | 'Feather';

export interface IconConfig {
  name: string;
  library?: IconLibrary;
}

export interface InkHeaderProps {
  title?: string;
  titleStyle?: object;
  bgColor?: string;
  leftIcon?: IconConfig;
  rightIcons?: IconConfig[];
  onClickLeft?: () => void;
  onClickRight?: (index: number) => void;
  iconColor?: string;
  iconSize?: number;
  elevation?: number;
  showShadow?: boolean;
}

const { width: SCREEN_WIDTH, } = Dimensions.get('window');
const HEADER_HEIGHT = Platform.OS === 'ios' ? 56 : 82;
const DEFAULT_ICON_SIZE = 24;
const ICON_TOUCHABLE_SIZE = 48;
const HORIZONTAL_PADDING = 10;

const InkHeader: React.FC<InkHeaderProps> = ({
  title = 'Title',
  titleStyle,
  bgColor = '#FFFFFF',
  leftIcon,
  rightIcons = [],
  onClickLeft = () => {},
  onClickRight = () => {},
  iconColor = '#333333',
  iconSize = DEFAULT_ICON_SIZE,
  elevation = 2,
  showShadow = true,
}) => {
  const renderIcon = (iconConfig: IconConfig, customSize?: number) => {
    const { name, library = 'MaterialIcons' } = iconConfig;
    const size = customSize || iconSize;

    switch (library) {
      case 'Ionicons':
        return <Ionicons name={name} size={size} color={iconColor} />;
      case 'FontAwesome':
        return <FontAwesome name={name} size={size} color={iconColor} />;
      case 'Feather':
        return <Feather name={name} size={size} color={iconColor} />;
      case 'MaterialIcons':
      default:
        return <Icon name={name} size={size} color={iconColor} />;
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: bgColor },
        showShadow && styles.shadow,
        showShadow && { elevation },
      ]}
    >
      {/* Left Icon Section */}
      <View style={styles.leftSection}>
        {leftIcon ? (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onClickLeft}
            activeOpacity={0.6}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            {renderIcon(leftIcon)}
          </TouchableOpacity>
        ) : (
          <View style={styles.iconButton} />
        )}
      </View>

      {/* Title Section */}
      <View style={styles.centerSection}>
        <Text
          style={[styles.title, titleStyle]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {title}
        </Text>
      </View>

      {/* Right Icons Section */}
      <View style={styles.rightSection}>
        {rightIcons.length > 0 ? (
          <View style={styles.rightIconsContainer}>
            {rightIcons.map((iconConfig, index) => (
              <TouchableOpacity
                key={`right-icon-${index}`}
                style={[
                  styles.iconButton,
                  index > 0 && styles.additionalIconMargin,
                ]}
                onPress={() => onClickRight(index)}
                activeOpacity={0.6}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              >
                {renderIcon(iconConfig)}
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.iconButton} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
    // paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  shadow: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  leftSection: {
    minWidth: ICON_TOUCHABLE_SIZE,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginHorizontal: 8,
  },
  rightSection: {
    minWidth: ICON_TOUCHABLE_SIZE,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  iconButton: {
    width: ICON_TOUCHABLE_SIZE,
    height: ICON_TOUCHABLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ICON_TOUCHABLE_SIZE / 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: 0.4,
    textAlign: 'center',
    marginBottom: 8,
    ...Platform.select({
      ios: {
        fontFamily: 'System',
        fontWeight: '600',
      },
      android: {
        fontFamily: 'Roboto-Medium',
        fontWeight: '700',
      },
    }),
  },
  rightIconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  additionalIconMargin: {
    // marginLeft: ICON_SPACING,
  },
});

export default InkHeader;