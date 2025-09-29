import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  KeyboardTypeOptions,
  DimensionValue,
} from 'react-native';

interface InkFieldProps {
  title?: string;
  titleColor?: string;
  titleTextSize?: number;
  titleTextWeight?:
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
  placeholder?: string;
  length?: number;
  textColor?: string;
  placeholderColor?: string;
  textSize?: number;
  onChangeInput: (text: string) => void;
  inputVal?: string;
  isBadInput?: string;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  bgColor?: string;
  width?: DimensionValue;
  height?: number;
  borderColor?: string;
  borderRadius?: number;
}

const InkField: React.FC<InkFieldProps> = ({
  title = 'Field Name',
  titleColor = '#000',
  titleTextSize = 16,
  titleTextWeight = 'normal',
  placeholder = 'Enter Text',
  length = 200,
  textColor = '#000',
  placeholderColor = '#888',
  textSize = 16,
  onChangeInput,
  inputVal = '',
  isBadInput,
  keyboardType = 'default',
  secureTextEntry = false,
  bgColor = '#f0f0f0',
  width = '90%',
  height = 50,
  borderColor = '#ccc',
  borderRadius = 10,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const containerStyle = {
    width: width,
    alignSelf: 'center' as 'center',
  };

  const inputContainerStyle = [
    styles.inputContainer,
    {
      height: height,
      backgroundColor: bgColor,
      borderRadius: borderRadius,
      borderColor: borderColor,
    },
    isFocused && styles.focused,
    isBadInput && styles.badInput,
  ];

  const textInputStyle = {
    color: textColor,
    fontSize: textSize,
  };

  const titleStyle = {
    color: titleColor,
    fontSize: titleTextSize,
    fontWeight: titleTextWeight,
  };

  return (
    <View style={containerStyle}>
      <Text style={titleStyle}>{title}</Text>
      <View style={inputContainerStyle}>
        <TextInput
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={[styles.textInput, textInputStyle]}
          value={inputVal}
          onChangeText={onChangeInput}
          placeholder={placeholder}
          keyboardType={keyboardType}
          placeholderTextColor={placeholderColor}
          secureTextEntry={secureTextEntry}
          maxLength={length}
          underlineColorAndroid={'transparent'}
        />
      </View>
      {isBadInput ? <Text style={styles.errorText}>{isBadInput}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    marginTop : 5,
    borderWidth: 1,
    justifyContent: 'center',
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textInput: {
    flex: 1,
  },
  focused: {
    borderColor: '#007BFF',
    shadowColor: '#007BFF',
  },
  badInput: {
    borderColor: '#DC3545',
  },
  errorText: {
    color: '#DC3545',
    marginTop: 5,
    marginLeft: 5,
  },
});

export default InkField;
