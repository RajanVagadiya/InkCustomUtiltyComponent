import {
  Modal,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  Dimensions,
} from 'react-native';
import React from 'react';

const { width: screenWidth } = Dimensions.get('window');

// ===== SUCCESS ALERT BOX =====
interface InkSuccessAlertProps {
  visible: boolean;
  title?: string;
  message: string;
  onConfirm?: () => void;
  onClose?: () => void;
  confirmText?: string;
  confirmButtonBgColor?: string;
  outerTouchCancel?: boolean;
  borderRadius?: number;
}

export const InkSuccessAlertBox = ({
  visible = false,
  title = 'Success!',
  message,
  onConfirm,
  onClose,
  confirmButtonBgColor= '#10B981',
  confirmText = 'Done',
  outerTouchCancel = false,
  borderRadius = 14,
}: InkSuccessAlertProps) => {
  const handleOverlayPress = () => {
    if (outerTouchCancel && onClose) {
      onClose();
    }
  };

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    if (onClose) onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
    >
      <Pressable style={successStyles.overlay} onPress={handleOverlayPress}>
        <Pressable
          style={successStyles.alertWrapper}
          onPress={e => e.stopPropagation()}
        >
          <View style={[successStyles.alertBox, { borderRadius }]}>
            {title && (
              <View style={successStyles.titleContainer}>
                <Text style={successStyles.title}>{title}</Text>
              </View>
            )}
            
            <View style={successStyles.messageContainer}>
              <Text style={successStyles.message}>{message}</Text>
            </View>
            
            <View style={successStyles.buttonContainer}>
              <TouchableOpacity
                style={[
                  successStyles.confirmButton,
                  { borderRadius: borderRadius * 0.7,backgroundColor:confirmButtonBgColor },
                ]}
                onPress={handleConfirm}
                activeOpacity={0.75}
              >
                <Text style={successStyles.confirmButtonText}>
                  {confirmText}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const successStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
  },
  alertWrapper: {
    width: '100%',
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertBox: {
    width: '100%',
    maxWidth: screenWidth * 0.88,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
    overflow: 'hidden',
  },
  titleContainer: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#059669',
    textAlign: 'center',
    lineHeight: 22,
  },
  messageContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 2,
  },
  message: {
    fontSize: 13,
    fontWeight: '400',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonContainer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
  },
  confirmButton: {
    backgroundColor: '#10B981',
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  confirmButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});

export default InkSuccessAlertBox;