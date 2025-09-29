import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  FlatList,
} from 'react-native';
import React from 'react';

const InkHeader = ({
  title,
  titleStyle,
  bgColor,
  leftIcon,
  rightIcons,
  onClickLeft,
  onClickRight,
  leftIconStyle,
  rightIconStyle,
}: any) => {
  return (
    <View
      style={{
        width: Dimensions.get('window').width,
        height: 70,
        backgroundColor: bgColor ? bgColor : 'white',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
      }}
    >
      <TouchableOpacity onPress={() => onClickLeft()}>
        <Image
          source={leftIcon}
          style={leftIconStyle ? leftIconStyle : { width: 25, height: 25 }}
        />
      </TouchableOpacity>
      <Text
        style={titleStyle ? titleStyle : { fontSize: 20, fontWeight: '600' }}
      >
        {title ? title : 'Title'}
      </Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={rightIcons}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={{
              height: '100%',
              width: 50,
              justifyContent: 'center',
              marginLeft: 10,
            }}
            onPress={() => onClickRight(index)}
          >
            <Image
              source={item}
              style={
                rightIconStyle ? rightIconStyle : { width: 25, height: 25 }
              }
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default InkHeader;

const styles = StyleSheet.create({});
