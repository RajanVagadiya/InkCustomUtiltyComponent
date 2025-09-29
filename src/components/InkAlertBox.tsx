import {
  Modal,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  Dimensions,
  TextStyle,
  ViewStyle,
} from 'react-native';
import React from 'react';

const { width: screenWidth } = Dimensions.get('window');

interface InkAlertBoxProps {
  visible: boolean;
  title?: string;
  message: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  outerTouchCancel?: boolean;
  titleStyle?: TextStyle;
  messageStyle?: TextStyle;
  borderRadius?: number;
  confirmText?: string;
  cancelText?: string;
  confirmButtonStyle?: ViewStyle;
  cancelButtonStyle?: ViewStyle;
  confirmTextStyle?: TextStyle;
  cancelTextStyle?: TextStyle;
  showCancelButton?: boolean;
  alertBoxStyle?: ViewStyle;
  overlayColor?: string;
}

const InkAlertBox = ({
  visible = false,
  title = 'Alert',
  message,
  onConfirm,
  onCancel,
  outerTouchCancel = true,
  titleStyle,
  messageStyle,
  borderRadius = 16,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmButtonStyle,
  cancelButtonStyle,
  confirmTextStyle,
  cancelTextStyle,
  showCancelButton = true,
  alertBoxStyle,
  overlayColor = 'rgba(0, 0, 0, 0.5)',
}: InkAlertBoxProps) => {

  const handleOverlayPress = () => {
    if (outerTouchCancel && onCancel) {
      onCancel();
    }
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <Modal 
      visible={visible} 
      transparent={true} 
      animationType="fade"
      statusBarTranslucent={true}
    >
      <Pressable 
        style={[styles.overlay, { backgroundColor: overlayColor }]} 
        onPress={handleOverlayPress}
      >
        <Pressable 
          style={styles.alertWrapper} 
          onPress={(e) => e.stopPropagation()}
        >
          <View style={[
            styles.alertBox, 
            { borderRadius }, 
            alertBoxStyle
          ]}>
            {/* Title Section */}
            {title && (
              <View style={styles.titleContainer}>
                <Text style={[styles.title, titleStyle]}>
                  {title}
                </Text>
              </View>
            )}

            {/* Message Section */}
            <View style={styles.messageContainer}>
              <Text style={[styles.message, messageStyle]}>
                {message}
              </Text>
            </View>

            {/* Button Section */}
            <View style={[
              styles.buttonContainer,
              !showCancelButton && styles.singleButtonContainer
            ]}>
              {showCancelButton && (
                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.cancelButton,
                    { borderRadius: borderRadius * 0.75 },
                    cancelButtonStyle
                  ]}
                  onPress={handleCancel}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.buttonText, styles.cancelButtonText, cancelTextStyle]}>
                    {cancelText}
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[
                  styles.button,
                  styles.confirmButton,
                  { borderRadius: borderRadius * 0.75 },
                  !showCancelButton && styles.fullWidthButton,
                  confirmButtonStyle
                ]}
                onPress={handleConfirm}
                activeOpacity={0.8}
              >
                <Text style={[styles.buttonText, styles.confirmButtonText, confirmTextStyle]}>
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

export default InkAlertBox;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  alertWrapper: {
    width: '100%',
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertBox: {
    width: '100%',
    maxWidth: screenWidth * 0.9,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    overflow: 'hidden',
  },
  titleContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 28,
  },
  messageContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  message: {
    fontSize: 16,
    fontWeight: '400',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    gap: 12,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  singleButtonContainer: {
    flexDirection: 'column',
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    minHeight: 56,
  },
  fullWidthButton: {
    flex: 1,
  },
  cancelButton: {
    borderColor : '#007AFF',
    borderWidth : 1,
    backgroundColor: '#F9FAFB',
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  cancelButtonText: {
    color: '#6B7280',
  },
  confirmButtonText: {
    color: '#FFFFFF',
  },
});

// Example Usage Component for Testing
// export const InkAlertBoxExample = () => {
//   const [alertVisible, setAlertVisible] = React.useState(false);
//   const [successAlertVisible, setSuccessAlertVisible] = React.useState(false);
//   const [warningAlertVisible, setWarningAlertVisible] = React.useState(false);
//   const [singleButtonAlertVisible, setSingleButtonAlertVisible] = React.useState(false);

//   return (
//     <View style={exampleStyles.container}>
//       <Text style={exampleStyles.heading}>InkAlertBox Examples</Text>
      
//       {/* Test Buttons */}
//       <TouchableOpacity 
//         style={exampleStyles.testButton}
//         onPress={() => setAlertVisible(true)}
//       >
//         <Text style={exampleStyles.testButtonText}>Show Basic Alert</Text>
//       </TouchableOpacity>

//       <TouchableOpacity 
//         style={[exampleStyles.testButton, { backgroundColor: '#10B981' }]}
//         onPress={() => setSuccessAlertVisible(true)}
//       >
//         <Text style={exampleStyles.testButtonText}>Show Success Alert</Text>
//       </TouchableOpacity>

//       <TouchableOpacity 
//         style={[exampleStyles.testButton, { backgroundColor: '#F59E0B' }]}
//         onPress={() => setWarningAlertVisible(true)}
//       >
//         <Text style={exampleStyles.testButtonText}>Show Warning Alert</Text>
//       </TouchableOpacity>

//       <TouchableOpacity 
//         style={[exampleStyles.testButton, { backgroundColor: '#8B5CF6' }]}
//         onPress={() => setSingleButtonAlertVisible(true)}
//       >
//         <Text style={exampleStyles.testButtonText}>Show Single Button Alert</Text>
//       </TouchableOpacity>

//       {/* Basic Alert */}
//       <InkAlertBox
//         visible={alertVisible}
//         title="Confirmation Required"
//         message="Are you sure you want to delete this item? This action cannot be undone."
//         onConfirm={() => {
//           console.log('Confirmed!');
//           setAlertVisible(false);
//         }}
//         onCancel={() => setAlertVisible(false)}
//         outerTouchCancel={true}
//       />

//       {/* Success Alert */}
//       <InkAlertBox
//         visible={successAlertVisible}
//         title="Success!"
//         message="Your changes have been saved successfully."
//         confirmText="Great!"
//         cancelText="Close"
//         onConfirm={() => {
//           console.log('Success acknowledged!');
//           setSuccessAlertVisible(false);
//         }}
//         onCancel={() => setSuccessAlertVisible(false)}
//         confirmButtonStyle={{ backgroundColor: '#10B981' }}
//         titleStyle={{ color: '#10B981' }}
//       />

//       {/* Warning Alert */}
//       <InkAlertBox
//         visible={warningAlertVisible}
//         title="Warning"
//         message="This action may have unexpected consequences. Please proceed with caution."
//         confirmText="Proceed"
//         cancelText="Go Back"
//         onConfirm={() => {
//           console.log('Warning accepted!');
//           setWarningAlertVisible(false);
//         }}
//         onCancel={() => setWarningAlertVisible(false)}
//         confirmButtonStyle={{ backgroundColor: '#F59E0B' }}
//         titleStyle={{ color: '#F59E0B' }}
//         borderRadius={12}
//         outerTouchCancel={false}
//       />

//       {/* Single Button Alert */}
//       <InkAlertBox
//         visible={singleButtonAlertVisible}
//         title="Information"
//         message="This is an informational message with only one button."
//         confirmText="OK"
//         showCancelButton={false}
//         onConfirm={() => {
//           console.log('Information acknowledged!');
//           setSingleButtonAlertVisible(false);
//         }}
//         confirmButtonStyle={{ backgroundColor: '#8B5CF6' }}
//         titleStyle={{ color: '#8B5CF6' }}
//       />
//     </View>
//   );
// };

// const exampleStyles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F3F4F6',
//     padding: 20,
//   },
//   heading: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginBottom: 40,
//     textAlign: 'center',
//   },
//   testButton: {
//     backgroundColor: '#007AFF',
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 8,
//     marginBottom: 16,
//     minWidth: 200,
//   },
//   testButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     textAlign: 'center',
//   },
// });