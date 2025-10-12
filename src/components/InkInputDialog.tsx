import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Pressable,
  ScrollView,
  TextInput,
  TextStyle,
  ViewStyle,
  Animated,
  KeyboardAvoidingView,
  Platform,
  TextInputProps,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

type InputFieldType = 'text' | 'email' | 'password' | 'number' | 'phone' | 'multiline';

interface InputField {
  id: string;
  label?: string;
  placeholder?: string;
  type?: InputFieldType;
  defaultValue?: string;
  required?: boolean;
  maxLength?: number;
  minLength?: number;
  multiline?: boolean;
  numberOfLines?: number;
  leftIcon?: string;
  rightIcon?: string;
  disabled?: boolean;
  validation?: (value: string) => string | null; // Returns error message or null
  
  // Styling
  inputStyle?: TextStyle;
  inputContainerStyle?: ViewStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  
  // TextInput props
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoCorrect?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
  secureTextEntry?: boolean;
}

interface InkInputDialogProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (values: Record<string, string>) => void;
  
  // Content
  title?: string;
  message?: string;
  inputs: InputField[];
  
  // Icon
  showIcon?: boolean;
  iconName?: string;
  iconSize?: number;
  iconColor?: string;
  iconBackgroundColor?: string;
  customIcon?: React.ReactNode;
  
  // Title customization
  titleStyle?: TextStyle;
  titleColor?: string;
  titleAlign?: 'left' | 'center' | 'right';
  
  // Message customization
  messageStyle?: TextStyle;
  messageColor?: string;
  messageAlign?: 'left' | 'center' | 'right';
  
  // Input field customization
  inputBackgroundColor?: string;
  inputBorderColor?: string;
  inputFocusBorderColor?: string;
  inputBorderWidth?: number;
  inputBorderRadius?: number;
  inputTextColor?: string;
  inputPlaceholderColor?: string;
  inputHeight?: number;
  inputPadding?: number;
  inputFontSize?: number;
  inputMarginBottom?: number;
  
  // Label customization
  labelColor?: string;
  labelFontSize?: number;
  labelFontWeight?: TextStyle['fontWeight'];
  labelMarginBottom?: number;
  showRequiredAsterisk?: boolean;
  requiredAsteriskColor?: string;
  
  // Error customization
  errorColor?: string;
  errorFontSize?: number;
  showErrorIcon?: boolean;
  errorIconName?: string;
  
  // Icon in input
  inputIconSize?: number;
  inputIconColor?: string;
  
  // Buttons
  cancelButtonText?: string;
  submitButtonText?: string;
  showCancelButton?: boolean;
  
  // Button customization
  buttonBorderRadius?: number;
  buttonHeight?: number;
  buttonGap?: number;
  submitButtonColor?: string;
  cancelButtonColor?: string;
  submitButtonTextColor?: string;
  cancelButtonTextColor?: string;
  buttonTextStyle?: TextStyle;
  cancelButtonStyle?: ViewStyle;
  submitButtonStyle?: ViewStyle;
  buttonsContainerStyle?: ViewStyle;
  
  // Container customization
  dialogBackgroundColor?: string;
  dialogBorderRadius?: number;
  dialogWidth?: number | `${number}%`;
  dialogPadding?: number;
  dialogMaxHeight?: number | `${number}%`;
  
  // Overlay customization
  overlayColor?: string;
  overlayOpacity?: number;
  dismissOnOverlayPress?: boolean;
  
  // Header customization
  showCloseButton?: boolean;
  closeIconName?: string;
  closeIconSize?: number;
  closeIconColor?: string;
  
  // Divider
  showDivider?: boolean;
  dividerColor?: string;
  
  // Custom styles
  containerStyle?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  headerStyle?: ViewStyle;
  overlayStyle?: ViewStyle;
  iconContainerStyle?: ViewStyle;
  inputsContainerStyle?: ViewStyle;
}

const InkInputDialog: React.FC<InkInputDialogProps> = ({
  visible = false,
  onClose,
  onSubmit,
  
  // Content
  title = 'Input Dialog',
  message,
  inputs,
  
  // Icon
  showIcon = false,
  iconName = 'create-outline',
  iconSize = 48,
  iconColor = '#007AFF',
  iconBackgroundColor = '#E5F1FF',
  customIcon,
  
  // Title
  titleStyle,
  titleColor = '#111827',
  titleAlign = 'center',
  
  // Message
  messageStyle,
  messageColor = '#6B7280',
  messageAlign = 'center',
  
  // Input field
  inputBackgroundColor = '#F9FAFB',
  inputBorderColor = '#E5E7EB',
  inputFocusBorderColor = '#007AFF',
  inputBorderWidth = 1,
  inputBorderRadius = 12,
  inputTextColor = '#111827',
  inputPlaceholderColor = '#9CA3AF',
  inputHeight = 48,
  inputPadding = 14,
  inputFontSize = 15,
  inputMarginBottom = 16,
  
  // Label
  labelColor = '#374151',
  labelFontSize = 14,
  labelFontWeight = '600',
  labelMarginBottom = 8,
  showRequiredAsterisk = true,
  requiredAsteriskColor = '#EF4444',
  
  // Error
  errorColor = '#EF4444',
  errorFontSize = 12,
  showErrorIcon = true,
  errorIconName = 'alert-circle',
  
  // Input icon
  inputIconSize = 20,
  inputIconColor = '#6B7280',
  
  // Buttons
  cancelButtonText = 'Cancel',
  submitButtonText = 'Submit',
  showCancelButton = true,
  
  // Button customization
  buttonBorderRadius = 12,
  buttonHeight = 48,
  buttonGap = 12,
  submitButtonColor = '#007AFF',
  cancelButtonColor = '#F3F4F6',
  submitButtonTextColor = '#FFFFFF',
  cancelButtonTextColor = '#374151',
  buttonTextStyle,
  cancelButtonStyle,
  submitButtonStyle,
  buttonsContainerStyle,
  
  // Container
  dialogBackgroundColor = '#FFFFFF',
  dialogBorderRadius = 20,
  dialogWidth = '90%',
  dialogPadding = 24,
  dialogMaxHeight = '90%',
  
  // Overlay
  overlayColor = '#000000',
  overlayOpacity = 0.5,
  dismissOnOverlayPress = false,
  
  // Header
  showCloseButton = true,
  closeIconName = 'close',
  closeIconSize = 24,
  closeIconColor = '#9CA3AF',
  
  // Divider
  showDivider = false,
  dividerColor = '#E5E7EB',
  
  // Custom styles
  containerStyle,
  contentContainerStyle,
  headerStyle,
  overlayStyle,
  iconContainerStyle,
  inputsContainerStyle,
}) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [inputErrors, setInputErrors] = useState<Record<string, string>>({});
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (visible) {
      // Initialize input values with default values
      const initialValues: Record<string, string> = {};
      inputs.forEach(input => {
        initialValues[input.id] = input.defaultValue || '';
      });
      setInputValues(initialValues);
      setInputErrors({});
      setShowPasswords({});
      
      // Animations
      Animated.spring(scaleAnim, {
        toValue: 1,
        damping: 15,
        mass: 1,
        stiffness: 150,
        useNativeDriver: true,
      }).start();
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      scaleAnim.setValue(0);
      fadeAnim.setValue(0);
    }
  }, [visible, inputs]);

  const handleOverlayPress = () => {
    if (dismissOnOverlayPress) {
      onClose();
    }
  };

  const handleInputChange = (id: string, value: string) => {
    setInputValues(prev => ({ ...prev, [id]: value }));
    // Clear error when user starts typing
    if (inputErrors[id]) {
      setInputErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const validateInputs = (): boolean => {
    const errors: Record<string, string> = {};
    let isValid = true;

    inputs.forEach(input => {
      const value = inputValues[input.id] || '';
      
      // Required validation
      if (input.required && !value.trim()) {
        errors[input.id] = `${input.label || 'This field'} is required`;
        isValid = false;
        return;
      }
      
      // Min length validation
      if (input.minLength && value.length < input.minLength) {
        errors[input.id] = `Minimum ${input.minLength} characters required`;
        isValid = false;
        return;
      }
      
      // Max length validation
      if (input.maxLength && value.length > input.maxLength) {
        errors[input.id] = `Maximum ${input.maxLength} characters allowed`;
        isValid = false;
        return;
      }
      
      // Email validation
      if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errors[input.id] = 'Invalid email address';
          isValid = false;
          return;
        }
      }
      
      // Phone validation
      if (input.type === 'phone' && value) {
        const phoneRegex = /^[0-9]{10,}$/;
        if (!phoneRegex.test(value.replace(/[^0-9]/g, ''))) {
          errors[input.id] = 'Invalid phone number';
          isValid = false;
          return;
        }
      }
      
      // Custom validation
      if (input.validation && value) {
        const error = input.validation(value);
        if (error) {
          errors[input.id] = error;
          isValid = false;
          return;
        }
      }
    });

    setInputErrors(errors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validateInputs()) {
      onSubmit(inputValues);
      onClose();
    }
  };

  const handleCancel = () => {
    setInputValues({});
    setInputErrors({});
    onClose();
  };

  const togglePasswordVisibility = (id: string) => {
    setShowPasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getKeyboardType = (input: InputField) => {
    if (input.keyboardType) return input.keyboardType;
    
    switch (input.type) {
      case 'email':
        return 'email-address';
      case 'number':
        return 'numeric';
      case 'phone':
        return 'phone-pad';
      default:
        return 'default';
    }
  };

  const renderIcon = () => {
    if (!showIcon) return null;

    if (customIcon) {
      return <View style={styles.iconWrapper}>{customIcon}</View>;
    }

    return (
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: iconBackgroundColor },
          iconContainerStyle,
        ]}
      >
        <Ionicons name={iconName} size={iconSize} color={iconColor} />
      </View>
    );
  };

  const renderInput = (input: InputField) => {
    const isFocused = focusedInput === input.id;
    const hasError = !!inputErrors[input.id];
    const isPassword = input.type === 'password' || input.secureTextEntry;
    const showPassword = showPasswords[input.id];

    return (
      <View key={input.id} style={[styles.inputWrapper, { marginBottom: inputMarginBottom }]}>
        {/* Label */}
        {input.label && (
          <View style={styles.labelContainer}>
            <Text
              style={[
                styles.label,
                {
                  color: labelColor,
                  fontSize: labelFontSize,
                  fontWeight: labelFontWeight,
                  marginBottom: labelMarginBottom,
                },
                input.labelStyle,
              ]}
            >
              {input.label}
              {input.required && showRequiredAsterisk && (
                <Text style={{ color: requiredAsteriskColor }}> *</Text>
              )}
            </Text>
          </View>
        )}

        {/* Input Container */}
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: input.disabled ? '#F3F4F6' : inputBackgroundColor,
              borderColor: hasError
                ? errorColor
                : isFocused
                ? inputFocusBorderColor
                : inputBorderColor,
              borderWidth: inputBorderWidth,
              borderRadius: inputBorderRadius,
              height: input.multiline ? undefined : inputHeight,
              minHeight: input.multiline ? inputHeight * 2 : inputHeight,
            },
            input.inputContainerStyle,
          ]}
        >
          {/* Left Icon */}
          {input.leftIcon && (
            <Ionicons
              name={input.leftIcon}
              size={inputIconSize}
              color={inputIconColor}
              style={styles.leftIcon}
            />
          )}

          {/* Text Input */}
          <TextInput
            style={[
              styles.input,
              {
                color: inputTextColor,
                fontSize: inputFontSize,
                paddingHorizontal: inputPadding,
                paddingVertical: input.multiline ? inputPadding : 0,
              },
              input.leftIcon && { paddingLeft: 0 },
              (input.rightIcon || isPassword) && { paddingRight: 0 },
              input.inputStyle,
            ]}
            value={inputValues[input.id] || ''}
            onChangeText={(value) => handleInputChange(input.id, value)}
            placeholder={input.placeholder}
            placeholderTextColor={inputPlaceholderColor}
            editable={!input.disabled}
            maxLength={input.maxLength}
            multiline={input.multiline}
            numberOfLines={input.numberOfLines}
            secureTextEntry={isPassword && !showPassword}
            keyboardType={getKeyboardType(input)}
            autoCapitalize={input.autoCapitalize || 'none'}
            autoCorrect={input.autoCorrect}
            onFocus={() => setFocusedInput(input.id)}
            onBlur={() => setFocusedInput(null)}
          />

          {/* Right Icon or Password Toggle */}
          {isPassword ? (
            <TouchableOpacity
              onPress={() => togglePasswordVisibility(input.id)}
              style={styles.rightIconButton}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={inputIconSize}
                color={inputIconColor}
              />
            </TouchableOpacity>
          ) : input.rightIcon ? (
            <Ionicons
              name={input.rightIcon}
              size={inputIconSize}
              color={inputIconColor}
              style={styles.rightIcon}
            />
          ) : null}
        </View>

        {/* Error Message */}
        {hasError && (
          <View style={styles.errorContainer}>
            {showErrorIcon && (
              <Ionicons
                name={errorIconName}
                size={errorFontSize + 2}
                color={errorColor}
                style={styles.errorIcon}
              />
            )}
            <Text
              style={[
                styles.errorText,
                { color: errorColor, fontSize: errorFontSize },
                input.errorStyle,
              ]}
            >
              {inputErrors[input.id]}
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <Animated.View
          style={[
            styles.overlay,
            {
              backgroundColor: `${overlayColor}${Math.round(overlayOpacity * 255).toString(16).padStart(2, '0')}`,
              opacity: fadeAnim,
            },
            overlayStyle,
          ]}
        >
          <Pressable style={styles.overlayPressable} onPress={handleOverlayPress}>
            <Animated.View
              style={[
                styles.dialogContainer,
                {
                  backgroundColor: dialogBackgroundColor,
                  borderRadius: dialogBorderRadius,
                  width: dialogWidth,
                  padding: dialogPadding,
                  maxHeight: dialogMaxHeight,
                  transform: [{ scale: scaleAnim }],
                },
                containerStyle,
              ]}
              onStartShouldSetResponder={() => true}
            >
              {/* Close Button */}
              {showCloseButton && (
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={handleCancel}
                  activeOpacity={0.6}
                >
                  <Ionicons name={closeIconName} size={closeIconSize} color={closeIconColor} />
                </TouchableOpacity>
              )}

              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
              >
                {/* Icon */}
                {renderIcon()}

                {/* Title */}
                {title && (
                  <View style={[styles.headerContainer, headerStyle]}>
                    <Text
                      style={[
                        styles.title,
                        {
                          color: titleColor,
                          textAlign: titleAlign,
                        },
                        titleStyle,
                      ]}
                    >
                      {title}
                    </Text>
                  </View>
                )}

                {/* Divider */}
                {showDivider && title && (
                  <View style={[styles.divider, { backgroundColor: dividerColor }]} />
                )}

                {/* Message */}
                {message && (
                  <Text
                    style={[
                      styles.message,
                      {
                        color: messageColor,
                        textAlign: messageAlign,
                      },
                      messageStyle,
                    ]}
                  >
                    {message}
                  </Text>
                )}

                {/* Input Fields */}
                <View style={[styles.inputsContainer, inputsContainerStyle]}>
                  {inputs.map(renderInput)}
                </View>

                {/* Buttons */}
                <View
                  style={[
                    styles.buttonsContainer,
                    { gap: buttonGap },
                    buttonsContainerStyle,
                  ]}
                >
                  {showCancelButton && (
                    <TouchableOpacity
                      style={[
                        styles.button,
                        {
                          backgroundColor: cancelButtonColor,
                          borderColor: '#D1D5DB',
                          borderWidth: 1,
                          borderRadius: buttonBorderRadius,
                          height: buttonHeight,
                        },
                        cancelButtonStyle,
                      ]}
                      onPress={handleCancel}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.buttonText,
                          { color: cancelButtonTextColor },
                          buttonTextStyle,
                        ]}
                      >
                        {cancelButtonText}
                      </Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={[
                      styles.button,
                      {
                        backgroundColor: submitButtonColor,
                        borderRadius: buttonBorderRadius,
                        height: buttonHeight,
                      },
                      submitButtonStyle,
                    ]}
                    onPress={handleSubmit}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.buttonText,
                        { color: submitButtonTextColor },
                        buttonTextStyle,
                      ]}
                    >
                      {submitButtonText}
                    </Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </Animated.View>
          </Pressable>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default InkInputDialog;

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayPressable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  dialogContainer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 16,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    padding: 4,
    borderRadius: 20,
  },
  contentContainer: {
    alignItems: 'center',
  },
  iconWrapper: {
    marginBottom: 16,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerContainer: {
    width: '100%',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: 0.2,
  },
  divider: {
    width: '100%',
    height: 1,
    marginVertical: 16,
    opacity: 0.5,
  },
  message: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
    marginBottom: 20,
  },
  inputsContainer: {
    width: '100%',
    marginBottom: 8,
  },
  inputWrapper: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    letterSpacing: 0.2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftIcon: {
    marginLeft: 14,
  },
  input: {
    flex: 1,
    fontWeight: '400',
  },
  rightIcon: {
    marginRight: 14,
  },
  rightIconButton: {
    padding: 14,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  errorIcon: {
    marginRight: 4,
  },
  errorText: {
    fontWeight: '500',
    flex: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 16,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});