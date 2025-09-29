import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Pressable,
  ScrollView,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface MultiItemPickerProps {
  visible: boolean;
  selectedOptionBgColor?: string;
  options: string[];
  onClose: () => void;
  onApply: (selectedOptions: string[]) => void;
  selectedValues?: string[];
  title?: string;
  outerTouchCancel?: boolean;
  resetButtonText?: string;
  applyButtonText?: string;
}

const InkMultiItemPicker = ({
  visible = false,
  selectedOptionBgColor = '#007AFF',
  options,
  onClose,
  onApply,
  selectedValues = [],
  title = 'Select Options',
  outerTouchCancel = false,
  resetButtonText = 'Reset',
  applyButtonText = 'Apply',
}: MultiItemPickerProps) => {
  const [internalSelectedValues, setInternalSelectedValues] = useState<
    string[]
  >([]);

  // Initialize internal state when modal becomes visible
  useEffect(() => {
    if (visible) {
      setInternalSelectedValues(selectedValues);
    }
  }, [visible, selectedValues]);

  const handleOptionToggle = (option: string) => {
    console.log('Toggling option:', option);
    setInternalSelectedValues(prev => {
      const isCurrentlySelected = prev.includes(option);
      if (isCurrentlySelected) {
        // Remove from selection
        const newSelection = prev.filter(item => item !== option);
        console.log('Removed, new selection:', newSelection);
        return newSelection;
      } else {
        // Add to selection
        const newSelection = [...prev, option];
        console.log('Added, new selection:', newSelection);
        return newSelection;
      }
    });
  };

  const handleReset = () => {
    console.log('Resetting selection');
    setInternalSelectedValues([]);
  };

  const handleApply = () => {
    console.log('Applying selection:', internalSelectedValues);
    onApply(internalSelectedValues);
    onClose();
  };

  const handleOverlayPress = () => {
    if (outerTouchCancel) {
      onClose();
    }
  };

  const handleCancel = () => {
    // Reset internal state to original values when canceling
    setInternalSelectedValues(selectedValues);
    onClose();
  };

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <Pressable style={styles.overlay} onPress={handleOverlayPress}>
        <Pressable
          style={styles.sheetContainer}
          onPress={e => e.stopPropagation()}
        >
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={handleCancel} style={styles.closeButton}>
              <Ionicons name="close-circle" size={26} color="#6B7280" />
            </TouchableOpacity>
          </View>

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
                    isSelected && {
                      backgroundColor: selectedOptionBgColor,
                      borderColor: selectedOptionBgColor,
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => handleOptionToggle(option)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.selectedOptionText,
                    ]}
                  >
                    {option}
                  </Text>
                  {isSelected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color="#FFFFFF"
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Selection Counter */}
          <View style={styles.selectionCounter}>
            <Text style={styles.counterText}>
              {internalSelectedValues.length} item
              {internalSelectedValues.length !== 1 ? 's' : ''} selected
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.resetBtn]}
              onPress={handleReset}
              activeOpacity={0.7}
            >
              <Text style={styles.resetBtnText}>{resetButtonText}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionBtn,
                styles.applyBtn,
                { backgroundColor: selectedOptionBgColor },
              ]}
              onPress={handleApply}
              activeOpacity={0.7}
            >
              <Text style={styles.applyBtnText}>{applyButtonText}</Text>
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
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    maxHeight: '82%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  closeButton: {
    padding: 2,
    marginLeft: 4,
  },
  optionsContainer: {
    flexGrow: 0,
    maxHeight: '65%',
  },
  optionsContentContainer: {
    paddingBottom: 8,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 48,
  },
  optionText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#374151',
    flex: 1,
    marginRight: 8,
    lineHeight: 18,
  },
  selectedOptionText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  selectionCounter: {
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
    marginBottom: 4,
  },
  counterText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    paddingTop: 4,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    paddingVertical: 10,
  },
  resetBtn: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  resetBtnText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  applyBtn: {
    // backgroundColor will be set dynamically
  },
  applyBtnText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});