import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  DimensionValue,
  GestureResponderEvent,
} from 'react-native';

interface InkButtonProps {
  title?: string;
  bgColor?: string;
  textColor?: string;
  textSize?: number;
  textWeight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  onPress: (event: GestureResponderEvent) => void;
}

const InkButton: React.FC<InkButtonProps> = ({
  title = 'InkButton',
  bgColor = '#007BFF',
  textColor = '#FFFFFF',
  textSize = 16,
  textWeight = 'bold',
  width = '90%',
  height = 50,
  borderRadius = 10,
  onPress,
}) => {
  const buttonStyle = [
    styles.button,
    {
      backgroundColor: bgColor,
      width: width,
      height: height,
      borderRadius: borderRadius,
    },
  ];

  const textStyle = [
    styles.text,
    {
      color: textColor,
      fontSize: textSize,
      fontWeight: textWeight,
    },
  ];

  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress} activeOpacity={0.8}>
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.30,
    shadowRadius: 3.84,
    elevation: 5,
    marginVertical: 10,
  },
  text: {
    textAlign: 'center',
  },
});

export default InkButton;
