import { 
  Dimensions, 
  Modal, 
  Pressable, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View 
} from 'react-native';
import React from 'react';

interface InkWarningAlertProps {
  visible: boolean;
  title?: string;
  message: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  confirmText?: string;
  cancelText?: string;
  borderRadius?: number;
}

const { width: screenWidth } = Dimensions.get('window');

export const InkWarningAlertBox = ({
  visible = false,
  title = 'Warning!',
  message,
  onConfirm,
  onCancel,
  onClose,
  confirmText = 'Proceed',
  cancelText = 'Cancel',
  borderRadius = 14,
}: InkWarningAlertProps) => {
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
      <Pressable style={warningStyles.overlay}>
        <Pressable 
          style={warningStyles.alertWrapper} 
          onPress={(e) => e.stopPropagation()}
        >
          <View style={[warningStyles.alertBox, { borderRadius }]}>
            {title && (
              <View style={warningStyles.titleContainer}>
                <Text style={warningStyles.title}>{title}</Text>
              </View>
            )}
            
            <View style={warningStyles.messageContainer}>
              <Text style={warningStyles.message}>{message}</Text>
            </View>
            
            <View style={warningStyles.buttonContainer}>
              <TouchableOpacity
                style={[
                  warningStyles.cancelButton, 
                  { borderRadius: borderRadius * 0.7 }
                ]}
                onPress={handleCancel}
                activeOpacity={0.75}
              >
                <Text style={warningStyles.cancelButtonText}>{cancelText}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  warningStyles.confirmButton, 
                  { borderRadius: borderRadius * 0.7 }
                ]}
                onPress={handleConfirm}
                activeOpacity={0.75}
              >
                <Text style={warningStyles.confirmButtonText}>{confirmText}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const warningStyles = StyleSheet.create({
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
    color: '#D97706',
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
    backgroundColor: '#F9FAFB',
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F59E0B',
    textAlign: 'center',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#F59E0B',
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

export default InkWarningAlertBox;