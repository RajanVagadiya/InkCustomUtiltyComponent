import {
  Dimensions,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';

interface InkConfirmAlertProps {
  visible: boolean;
  title?: string;
  message: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  confirmText?: string;
  cancelText?: string;
  borderRadius?: number;
  confirmButtonColor?: string;
  cancelButtonColor?: string;
  cancelButtonBorderColor?: string;
  cancelButtonTextColor?: string;
  confirmButtonTextColor?: string;
}

const { width: screenWidth } = Dimensions.get('window');

export const InkConfirmAlertBox = ({
  visible = false,
  title = 'Confirm Action',
  message,
  onConfirm,
  onCancel,
  onClose,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  borderRadius = 14,
  confirmButtonColor = '#2563EB',
  cancelButtonColor = '#F9FAFB',
  cancelButtonBorderColor = '#2563EB',
  cancelButtonTextColor = '#2563EB',
  confirmButtonTextColor = '#FFFFFF',
}: InkConfirmAlertProps) => {
  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    if (onClose) onClose();
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    if (onClose) onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
    >
      <Pressable style={confirmStyles.overlay}>
        <Pressable
          style={confirmStyles.alertWrapper}
          onPress={e => e.stopPropagation()}
        >
          <View style={[confirmStyles.alertBox, { borderRadius }]}>
            {title && (
              <View style={confirmStyles.titleContainer}>
                <Text style={confirmStyles.title}>{title}</Text>
              </View>
            )}
            
            <View style={confirmStyles.messageContainer}>
              <Text style={confirmStyles.message}>{message}</Text>
            </View>
            
            <View style={confirmStyles.buttonContainer}>
              <TouchableOpacity
                style={[
                  confirmStyles.cancelButton,
                  { 
                    borderRadius: borderRadius * 0.7,
                    backgroundColor: cancelButtonColor,
                    borderColor: cancelButtonBorderColor,
                  },
                ]}
                onPress={handleCancel}
                activeOpacity={0.75}
              >
                <Text style={[
                  confirmStyles.cancelButtonText,
                  { color: cancelButtonTextColor }
                ]}>
                  {cancelText}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  confirmStyles.confirmButton,
                  { 
                    borderRadius: borderRadius * 0.7,
                    backgroundColor: confirmButtonColor,
                  },
                ]}
                onPress={handleConfirm}
                activeOpacity={0.75}
              >
                <Text style={[
                  confirmStyles.confirmButtonText,
                  { color: confirmButtonTextColor }
                ]}>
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

const confirmStyles = StyleSheet.create({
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
    color: '#1D4ED8',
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
    gap: 10,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    borderWidth: 1,
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  confirmButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  confirmButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default InkConfirmAlertBox;