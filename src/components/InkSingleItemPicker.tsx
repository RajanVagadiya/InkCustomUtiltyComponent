import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Pressable,
  ScrollView,
} from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface BottomSheetProps {
  visible: boolean;
  selectedOptionBgColor?: string;
  options: string[];
  onClose: () => void;
  onSelect: (option: string) => void;
  selectedValue?: string;
  title?: string;
  outerTouchCancel?: boolean;
}

const InkSingleItemPicker = ({
  visible = false,
  selectedOptionBgColor = '#007AFF',
  options,
  onClose,
  onSelect,
  selectedValue,
  title = 'Select an Option',
  outerTouchCancel = false,
}: BottomSheetProps) => {
  const handleOptionSelect = (option: string) => {
    console.log('Selected option:', option);
    console.log('Current selectedValue:', selectedValue);
    onSelect(option);
    // Don't close immediately to see the selection change
    setTimeout(() => {
      onClose();
    }, 150);
  };

  const handleOverlayPress = () => {
    if (outerTouchCancel) {
      onClose();
    }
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
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close-circle" size={26} color="#6B7280" />
            </TouchableOpacity>
          </View>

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
                    isSelected && {
                      backgroundColor: selectedOptionBgColor,
                      borderColor: selectedOptionBgColor,
                      borderWidth: 1.5,
                    },
                  ]}
                  onPress={() => handleOptionSelect(option)}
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
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default InkSingleItemPicker;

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
    maxHeight: '78%',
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
    maxHeight: '85%',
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
});