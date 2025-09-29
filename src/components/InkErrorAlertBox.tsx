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

// ===== ERROR ALERT BOX =====
interface InkErrorAlertProps {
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

export const InkErrorAlertBox = ({
  visible = false,
  title = 'Error!',
  message,
  onConfirm,
  onClose,
  confirmButtonBgColor = '#EF4444',
  confirmText = 'OK',
  outerTouchCancel = false,
  borderRadius = 14,
}: InkErrorAlertProps) => {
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
      <Pressable style={errorStyles.overlay} onPress={handleOverlayPress}>
        <Pressable
          style={errorStyles.alertWrapper}
          onPress={e => e.stopPropagation()}
        >
          <View style={[errorStyles.alertBox, { borderRadius }]}>
            {title && (
              <View style={errorStyles.titleContainer}>
                <Text style={errorStyles.title}>{String(title)}</Text>
              </View>
            )}
            
            <View style={errorStyles.messageContainer}>
              <Text style={errorStyles.message}>{String(message || '')}</Text>
            </View>
            
            <View style={errorStyles.buttonContainer}>
              <TouchableOpacity
                style={[
                  errorStyles.confirmButton,
                  { borderRadius: borderRadius * 0.7, backgroundColor: confirmButtonBgColor },
                ]}
                onPress={handleConfirm}
                activeOpacity={0.75}
              >
                <Text style={errorStyles.confirmButtonText}>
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

const errorStyles = StyleSheet.create({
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
    color: '#DC2626',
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
    backgroundColor: '#EF4444',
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

export default InkErrorAlertBox;