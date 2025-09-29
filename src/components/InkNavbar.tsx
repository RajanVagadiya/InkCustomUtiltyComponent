import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';

interface TabItem {
  title: string;
  iconFamily: 'Ionicons' | 'FontAwesome' | 'AntDesign'; // Specify which icon family to use
  iconName: string; // default icon name
  activeIconName?: string; // optional active state icon
  rightIconName?: string; // optional right icon
  rightIconFamily?: 'Ionicons' | 'FontAwesome' | 'AntDesign'; // optional right icon family
}

interface InkNavbarProps {
  tabItems: TabItem[];
  onSelected: (index: number) => void;
  height?: number;
  leftBorderRadius?: number;
  rightBorderRadius?: number;
  bgColor?: string;
  activeColor?: string;
  inactiveColor?: string;
  activeBgColor?: string;
}

const InkNavbar: React.FC<InkNavbarProps> = ({
  tabItems,
  onSelected,
  height = 64,
  leftBorderRadius = 1,
  rightBorderRadius = 1,
  bgColor = '#ffffff',
  activeColor = '#007BFF',
  inactiveColor = '#888888',
  activeBgColor = 'transparent',
}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const handlePress = (index: number) => {
    setSelectedTab(index);
    onSelected(index);
  };

  const renderIcon = (item: TabItem, isActive: boolean, color: string) => {
    const iconName =
      isActive && item.activeIconName ? item.activeIconName : item.iconName;
    switch (item.iconFamily) {
      case 'Ionicons':
        return <Ionicons name={iconName} size={24} color={color} />;
      case 'FontAwesome':
        return <FontAwesome name={iconName} size={24} color={color} />;
      case 'AntDesign':
        return <AntDesign name={iconName} size={24} color={color} />;
      default:
        return <AntDesign name={iconName} size={24} color={color} />; // fallback
    }
  };

  const renderRightIcon = (item: TabItem, isActive: boolean, color: string) => {
    if (!isActive || !item.rightIconName) {
      return null;
    }
    switch (item.rightIconFamily) {
      case 'Ionicons':
        return <Ionicons name={item.rightIconName} size={24} color={color} />;
      case 'FontAwesome':
        return <FontAwesome name={item.rightIconName} size={24} color={color} />;
      case 'AntDesign':
        return <AntDesign name={item.rightIconName} size={24} color={color} />;
      default:
        return <AntDesign name={item.rightIconName} size={24} color={color} />; // fallback
    }
  };

  return (
    <View
      style={[
        styles.container,
        { height, backgroundColor: bgColor },
        {
          borderTopLeftRadius: leftBorderRadius,
          borderTopRightRadius: rightBorderRadius,
        },
      ]}
    >
      {tabItems.map((item, index) => {
        const isActive = selectedTab === index;
        const color = isActive ? activeColor : inactiveColor;
        return (
          <TouchableOpacity
            key={index}
            style={[
              styles.tabItem,
              isActive && { backgroundColor: activeBgColor },
            ]}
            onPress={() => handlePress(index)}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              {renderIcon(item, isActive, color)}
              {renderRightIcon(item, isActive, color)}
            </View>
            <Text style={[styles.tabTitle, { color }]}>{item.title}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 42,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    paddingHorizontal: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabTitle: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
});

export default InkNavbar;
