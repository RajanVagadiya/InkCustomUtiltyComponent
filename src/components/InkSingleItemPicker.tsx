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
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface InkSingleItemPickerProps {
  visible: boolean;
  options: string[];
  onClose: () => void;
  onSelect: (option: string) => void;
  selectedValue?: string;
  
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
  
  // Behavior
  outerTouchCancel?: boolean;
  closeDelay?: number;
  showCloseButton?: boolean;
  
  // Custom styles
  headerStyle?: ViewStyle;
  optionContainerStyle?: ViewStyle;
  overlayStyle?: ViewStyle;
}

const InkSingleItemPicker: React.FC<InkSingleItemPickerProps> = ({
  visible = false,
  options,
  onClose,
  onSelect,
  selectedValue,
  
  // Title props
  title = 'Select an Option',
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
  maxHeight = '80%',
  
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
  
  // Behavior props
  outerTouchCancel = true,
  closeDelay = 200,
  showCloseButton = true,
  
  // Custom styles
  headerStyle,
  optionContainerStyle,
  overlayStyle,
}) => {
  const handleOptionSelect = (option: string) => {
    onSelect(option);
    setTimeout(() => {
      onClose();
    }, closeDelay);
  };

  const handleOverlayPress = () => {
    if (outerTouchCancel) {
      onClose();
    }
  };

  const finalCheckIconColor = checkIconColor || selectedOptionTextColor;
  const finalSelectedBorderColor = selectedOptionBorderColor || selectedOptionBackgroundColor;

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
                onPress={onClose}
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
              const isSelected = selectedValue === option;
              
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
                  onPress={() => handleOptionSelect(option)}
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
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default InkSingleItemPicker;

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
});