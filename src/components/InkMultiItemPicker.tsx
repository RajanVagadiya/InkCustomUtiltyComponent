import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Pressable,
  ScrollView,
  TextStyle,
  ViewStyle,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface InkMultiItemPickerProps {
  visible: boolean;
  options: string[];
  onClose: () => void;
  onApply: (selectedOptions: string[]) => void;
  selectedValues?: string[];
  
  // Title customization
  title?: string;
  titleStyle?: TextStyle;
  titleColor?: string;
  
  // Option customization
  optionTextStyle?: TextStyle;
  optionTextColor?: string;
  optionBackgroundColor?: string;
  optionBorderColor?: string;
  optionBorderWidth?: number;
  optionBorderRadius?: number;
  optionPadding?: number;
  optionMarginBottom?: number;
  
  // Selected option customization
  selectedOptionBackgroundColor?: string;
  selectedOptionBorderColor?: string;
  selectedOptionTextColor?: string;
  selectedOptionTextStyle?: TextStyle;
  selectedOptionBorderWidth?: number;
  
  // Container customization
  containerBackgroundColor?: string;
  containerBorderRadius?: number;
  overlayColor?: string;
  overlayOpacity?: number;
  maxHeight?: number | `${number}%`;
  
  // Icon customization
  showCheckIcon?: boolean;
  checkIconName?: string;
  checkIconSize?: number;
  checkIconColor?: string;
  closeIconName?: string;
  closeIconSize?: number;
  closeIconColor?: string;
  
  // Drag handle customization
  showDragHandle?: boolean;
  dragHandleColor?: string;
  dragHandleWidth?: number;
  dragHandleHeight?: number;
  dragHandleBorderRadius?: number;
  
  // Counter customization
  showCounter?: boolean;
  counterTextStyle?: TextStyle;
  counterTextColor?: string;
  counterBackgroundColor?: string;
  counterBorderColor?: string;
  counterText?: (count: number) => string;
  
  // Button customization
  resetButtonText?: string;
  applyButtonText?: string;
  resetButtonStyle?: ViewStyle;
  applyButtonStyle?: ViewStyle;
  resetButtonTextStyle?: TextStyle;
  applyButtonTextStyle?: TextStyle;
  resetButtonColor?: string;
  applyButtonColor?: string;
  resetButtonTextColor?: string;
  applyButtonTextColor?: string;
  resetButtonBorderColor?: string;
  resetButtonBorderWidth?: number;
  applyButtonBorderColor?: string;
  applyButtonBorderWidth?: number;
  buttonBorderRadius?: number;
  buttonHeight?: number;
  buttonGap?: number;
  
  // Behavior
  outerTouchCancel?: boolean;
  showCloseButton?: boolean;
  
  // Custom styles
  headerStyle?: ViewStyle;
  optionContainerStyle?: ViewStyle;
  overlayStyle?: ViewStyle;
  counterContainerStyle?: ViewStyle;
  buttonsContainerStyle?: ViewStyle;
}

const InkMultiItemPicker: React.FC<InkMultiItemPickerProps> = ({
  visible = false,
  options,
  onClose,
  onApply,
  selectedValues = [],
  
  // Title props
  title = 'Select Options',
  titleStyle,
  titleColor = '#111827',
  
  // Option props
  optionTextStyle,
  optionTextColor = '#374151',
  optionBackgroundColor = '#F9FAFB',
  optionBorderColor = '#E5E7EB',
  optionBorderWidth = 1,
  optionBorderRadius = 12,
  optionPadding = 16,
  optionMarginBottom = 10,
  
  // Selected option props
  selectedOptionBackgroundColor = '#007AFF',
  selectedOptionBorderColor,
  selectedOptionTextColor = '#FFFFFF',
  selectedOptionTextStyle,
  selectedOptionBorderWidth = 1.5,
  
  // Container props
  containerBackgroundColor = '#FFFFFF',
  containerBorderRadius = 24,
  overlayColor = '#000000',
  overlayOpacity = 0.5,
  maxHeight = '85%',
  
  // Icon props
  showCheckIcon = true,
  checkIconName = 'checkmark-circle',
  checkIconSize = 22,
  checkIconColor,
  closeIconName = 'close-circle',
  closeIconSize = 28,
  closeIconColor = '#6B7280',
  
  // Drag handle props
  showDragHandle = true,
  dragHandleColor = '#D1D5DB',
  dragHandleWidth = 40,
  dragHandleHeight = 4,
  dragHandleBorderRadius = 2,
  
  // Counter props
  showCounter = true,
  counterTextStyle,
  counterTextColor = '#6B7280',
  counterBackgroundColor = 'transparent',
  counterBorderColor = '#E5E7EB',
  counterText,
  
  // Button props
  resetButtonText = 'Reset',
  applyButtonText = 'Apply',
  resetButtonStyle,
  applyButtonStyle,
  resetButtonTextStyle,
  applyButtonTextStyle,
  resetButtonColor = '#F3F4F6',
  applyButtonColor,
  resetButtonTextColor = '#374151',
  applyButtonTextColor = '#FFFFFF',
  resetButtonBorderColor = '#D1D5DB',
  resetButtonBorderWidth = 1,
  applyButtonBorderColor,
  applyButtonBorderWidth = 0,
  buttonBorderRadius = 12,
  buttonHeight = 48,
  buttonGap = 12,
  
  // Behavior props
  outerTouchCancel = true,
  showCloseButton = true,
  
  // Custom styles
  headerStyle,
  optionContainerStyle,
  overlayStyle,
  counterContainerStyle,
  buttonsContainerStyle,
}) => {
  const [internalSelectedValues, setInternalSelectedValues] = useState<string[]>([]);

  useEffect(() => {
    if (visible) {
      setInternalSelectedValues(selectedValues);
    }
  }, [visible, selectedValues]);

  const handleOptionToggle = (option: string) => {
    setInternalSelectedValues(prev => {
      const isCurrentlySelected = prev.includes(option);
      if (isCurrentlySelected) {
        return prev.filter(item => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  const handleReset = () => {
    setInternalSelectedValues([]);
  };

  const handleApply = () => {
    onApply(internalSelectedValues);
    onClose();
  };

  const handleOverlayPress = () => {
    if (outerTouchCancel) {
      onClose();
    }
  };

  const handleCancel = () => {
    setInternalSelectedValues(selectedValues);
    onClose();
  };

  const getCounterText = () => {
    const count = internalSelectedValues.length;
    if (counterText) {
      return counterText(count);
    }
    return `${count} item${count !== 1 ? 's' : ''} selected`;
  };

  const finalCheckIconColor = checkIconColor || selectedOptionTextColor;
  const finalSelectedBorderColor = selectedOptionBorderColor || selectedOptionBackgroundColor;
  const finalApplyButtonColor = applyButtonColor || selectedOptionBackgroundColor;
  const finalApplyBorderColor = applyButtonBorderColor || finalApplyButtonColor;

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <Pressable
        style={[
          styles.overlay,
          {
            backgroundColor: `${overlayColor}${Math.round(overlayOpacity * 255).toString(16).padStart(2, '0')}`,
          },
          overlayStyle,
        ]}
        onPress={handleOverlayPress}
      >
        <Pressable
          style={[
            styles.sheetContainer,
            {
              backgroundColor: containerBackgroundColor,
              borderTopLeftRadius: containerBorderRadius,
              borderTopRightRadius: containerBorderRadius,
              maxHeight: maxHeight,
            },
          ]}
          onPress={e => e.stopPropagation()}
        >
          {/* Drag Handle */}
          {showDragHandle && (
            <TouchableOpacity
              onPress={onClose}
              style={styles.dragHandleContainer}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.dragHandle,
                  {
                    backgroundColor: dragHandleColor,
                    width: dragHandleWidth,
                    height: dragHandleHeight,
                    borderRadius: dragHandleBorderRadius,
                  },
                ]}
              />
            </TouchableOpacity>
          )}

          {/* Header */}
          <View style={[styles.header, headerStyle]}>
            <Text
              style={[
                styles.title,
                { color: titleColor },
                titleStyle,
              ]}
            >
              {title}
            </Text>
            {showCloseButton && (
              <TouchableOpacity
                onPress={handleCancel}
                style={styles.closeButton}
                activeOpacity={0.6}
              >
                <Ionicons
                  name={closeIconName}
                  size={closeIconSize}
                  color={closeIconColor}
                />
              </TouchableOpacity>
            )}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Options List */}
          <ScrollView
            style={styles.optionsContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.optionsContentContainer}
          >
            {options.map((option: string, index: number) => {
              const isSelected = internalSelectedValues.includes(option);
              
              return (
                <TouchableOpacity
                  key={`${option}-${index}`}
                  style={[
                    styles.optionBtn,
                    {
                      backgroundColor: isSelected
                        ? selectedOptionBackgroundColor
                        : optionBackgroundColor,
                      borderColor: isSelected
                        ? finalSelectedBorderColor
                        : optionBorderColor,
                      borderWidth: isSelected
                        ? selectedOptionBorderWidth
                        : optionBorderWidth,
                      borderRadius: optionBorderRadius,
                      paddingVertical: optionPadding * 0.625,
                      paddingHorizontal: optionPadding,
                      marginBottom: optionMarginBottom,
                    },
                    optionContainerStyle,
                  ]}
                  onPress={() => handleOptionToggle(option)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: isSelected
                          ? selectedOptionTextColor
                          : optionTextColor,
                      },
                      optionTextStyle,
                      isSelected && selectedOptionTextStyle,
                    ]}
                  >
                    {option}
                  </Text>
                  {isSelected && showCheckIcon && (
                    <Ionicons
                      name={checkIconName}
                      size={checkIconSize}
                      color={finalCheckIconColor}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Selection Counter */}
          {showCounter && (
            <View
              style={[
                styles.selectionCounter,
                {
                  backgroundColor: counterBackgroundColor,
                  borderTopColor: counterBorderColor,
                },
                counterContainerStyle,
              ]}
            >
              <Text
                style={[
                  styles.counterText,
                  { color: counterTextColor },
                  counterTextStyle,
                ]}
              >
                {getCounterText()}
              </Text>
            </View>
          )}

          {/* Action Buttons */}
          <View
            style={[
              styles.actionButtons,
              { gap: buttonGap },
              buttonsContainerStyle,
            ]}
          >
            <TouchableOpacity
              style={[
                styles.actionBtn,
                {
                  backgroundColor: resetButtonColor,
                  borderColor: resetButtonBorderColor,
                  borderWidth: resetButtonBorderWidth,
                  borderRadius: buttonBorderRadius,
                  height: buttonHeight,
                },
                resetButtonStyle,
              ]}
              onPress={handleReset}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.buttonText,
                  { color: resetButtonTextColor },
                  resetButtonTextStyle,
                ]}
              >
                {resetButtonText}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionBtn,
                {
                  backgroundColor: finalApplyButtonColor,
                  borderColor: finalApplyBorderColor,
                  borderWidth: applyButtonBorderWidth,
                  borderRadius: buttonBorderRadius,
                  height: buttonHeight,
                },
                applyButtonStyle,
              ]}
              onPress={handleApply}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.buttonText,
                  { color: applyButtonTextColor },
                  applyButtonTextStyle,
                ]}
              >
                {applyButtonText}
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default InkMultiItemPicker;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    width: '100%',
    paddingTop: 12,
    paddingBottom: 24,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  dragHandleContainer: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 4,
  },
  dragHandle: {
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    marginRight: 12,
  },
  closeButton: {
    padding: 4,
    borderRadius: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 16,
    opacity: 0.5,
  },
  optionsContainer: {
    flexGrow: 0,
  },
  optionsContentContainer: {
    paddingBottom: 4,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 52,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
    marginRight: 12,
    lineHeight: 20,
  },
  selectionCounter: {
    paddingVertical: 14,
    alignItems: 'center',
    borderTopWidth: 1,
    marginTop: 12,
    marginBottom: 4,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 12,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});