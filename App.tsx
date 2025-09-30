import {
  Alert,
  Button,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import InkButton from './src/components/InkButton';
import InkField from './src/components/InkField';
import InkNavbar from './src/components/InkNavbar';
import InkScreen from './src/components/InkScreen';
import InkHeader from './src/components/InkHeader';
import InkSingleItemPicker from './src/components/InkSingleItemPicker';
import InkSuccessAlertBox from './src/components/InkSuccessAlertBox';
import InkWarningAlertBox from './src/components/InkWarningAlertBox';
import { InkConfirmAlertBox } from './src/components/InkConfirmAlertBox';
import InkMultiItemPicker from './src/components/InkMultiItemPicker';
import { InkErrorAlertBox } from './src/components/InkErrorAlertBox';

const App = () => {
  const [name, setName] = useState('');
  const [selectedTabItem, setSelectedTabItem] = useState(0);
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [selectedValue, setSelectedValue] = React.useState<string>('');
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  
  const tabItems = [
    {
      title: 'Home',
      iconFamily: 'AntDesign' as const,
      iconName: 'home',
      activeIconName: 'home',
    },
    {
      title: 'Search',
      iconFamily: 'Ionicons' as const,
      iconName: 'search-outline',
      activeIconName: 'search',
    },
    {
      title: 'Heart',
      iconFamily: 'FontAwesome' as const,
      iconName: 'heart-o',
      activeIconName: 'heart',
    },
    {
      title: 'Profile',
      iconFamily: 'Ionicons' as const,
      iconName: 'person-outline',
      activeIconName: 'person',
    },
  ];

  const handleTabSelect = (index: number) => {
    console.log('Selected tab:', index);
    setSelectedTabItem(index);
  };

  const handleApply = (selected: string[]) => {
    console.log('Before apply - selectedItems:', selectedItems);
    console.log('Applying selection:', selected);
    setSelectedItems(selected);
    console.log('After apply - selectedItems should be:', selected);
  };
  
   const handleLeftIconPress = () => {
    Alert.alert('Left Icon', 'Back button pressed');
  };

  const handleRightIconPress = (index: number) => {
    Alert.alert('Right Icon', `Icon at index ${index} pressed`);
  };
  return (
    <View style={styles.container}>
      {/* Custom text Fied Ink Navbar */}
      {/* <InkField
        title="Name"
        width={'90%'}
        placeholder={'Enter Name'}
        inputVal={name}
        onChangeInput={(text: string) => setName(text)}
        borderRadius={9}
        isBadInput={name.length === 0 ? 'Name is required' : undefined}
      /> */}

      {/* Custom Button Ink Navbar */}
      {/* <InkButton
        width={'90%'}
        height={50}
        title={'Submit'}
        bgColor={'purple'}
        borderRadius={17}
        textColor={'white'}
        textSize={17}
        textWeight={'600'}
        onPress={() => Alert.alert('Hello')}
      /> */}

       {/* Custom Navbar */}
      {/* <InkNavbar
        tabItems={tabItems}
        onSelected={handleTabSelect}
        height={64}
        bgColor="#ffffff"
        activeColor="#007BFF"
        inactiveColor="#888888"
      /> */}

      {/* Custom intro screen */}
      <InkScreen
        screens={[
          {
            image: 'https://reactnative.dev/img/tiny_logo.png',
            title: 'Slide 1',
            desc: 'Description 1',
          },
          {
            image: 'https://reactnative.dev/img/tiny_logo.png',
            title: 'Slide 2',
            desc: 'Description 2',
          },
          {
            image:
              'https://reactnative.dev/img/tiny_logo.png',
            title: 'Slide 3',
            desc: 'Description 3',
          },
        ]}
        titleStyle={{ fontSize: 30, color: 'blue',marginTop: 12}}
        descStyle={{ fontSize: 20, color: 'red' }}
        activeDotColor="black"
        inactiveDotColor="gray"
        bgColor="#f0f0f0"
        buttonBgColor="black"
      />

      {/* Custom Header */}
       {/* <InkHeader
            title="Home"
            leftIcon={{ name: 'menu', library: 'MaterialIcons' }}
            rightIcons={[
              { name: 'search', library: 'MaterialIcons' },
              { name: 'notifications', library: 'MaterialIcons' }
            ]}
            onClickLeft={handleLeftIconPress}
            onClickRight={handleRightIconPress}
            iconColor="black"
            iconSize={24}
          /> */}

          {/* ITEM PICKER*/}

      {/* Use case of Item Picker */}
      {/* <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 15,
            borderRadius: 10,
            marginBottom: 20,
          }}
          onPress={() => setIsPickerVisible(true)}
        >
          <Text style={{ color: 'white', fontSize: 16 }}>Open Picker</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 16, marginBottom: 10 }}>
          Selected: {selectedValue || 'None'}
        </Text>
        <View
          style={{
            marginTop: 20,
            padding: 15,
            backgroundColor: '#f5f5f5',
            borderRadius: 8,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>
            Selected Items ({selectedItems.length}):
          </Text>
          <Text style={{ fontSize: 14, color: '#333' }}>
            {selectedItems.length > 0
              ? selectedItems.join(', ')
              : 'None selected'}
          </Text>
        </View>
        <InkSingleItemPicker
          visible={isPickerVisible}
          options={['Option 1', 'Option 2', 'Option 3']}
          selectedValue={selectedValue}
          onSelect={setSelectedValue}
          onClose={() => setIsPickerVisible(false)}
          title="Choose an Option"
          selectedOptionBgColor="#007AFF"
        />
        <InkMultiItemPicker
          visible={isPickerVisible}
          options={[
            'Option 1',
            'Option 2',
            'Option 3',
            'Option 4',
            'Option 5',
            'Option 6',
          ]}
          selectedValues={selectedItems}
          onApply={handleApply} // Use the debug version
          onClose={() => setIsPickerVisible(false)}
          title="Choose Multiple Items"
          selectedOptionBgColor="#007AFF"
        />
      </View> */}
      

          {/* ALERT BOX  */}
      {/* Use case of Alert Box */}
      <TouchableOpacity
        style={{
          backgroundColor: '#007AFF',
          padding: 15,
          borderRadius: 10,
          marginBottom: 150,
        }}
        onPress={() => setIsAlertVisible(true)}
      >
        <Text style={{ color: 'white', fontSize: 16 }}>Show Alert</Text>
      </TouchableOpacity>

      {/* Success Alert Box */}
      {/* <InkSuccessAlertBox
        visible={isAlertVisible}
        message="Profile saved!"
        onClose={() => setIsAlertVisible(false)}
      /> */}

      {/* Warning Alert Box */}
      {/* <InkWarningAlertBox
        visible={isAlertVisible}
        message="Delete all data?"
         onConfirm={() => handleDelete()}
        onClose={() => setIsAlertVisible(false)}
      /> */}

      {/* Confirm Alert Usage */}
      {/* <InkConfirmAlertBox
        visible={isAlertVisible}
        message="Remove this item?"
        // onConfirm={() => removeItem()}
        onClose={() => setIsAlertVisible(false)}
      /> */}

      {/* Error Alert usage */}
      {/* <InkErrorAlertBox
        visible={isAlertVisible}
        message={'An error occurred'}
        onClose={() =>setIsAlertVisible(false)}
      /> */}
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
});
