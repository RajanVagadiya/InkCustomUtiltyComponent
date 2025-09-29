import React, { useState, useRef } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  Image,
  Dimensions,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ViewabilityConfig,
  ViewToken,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface Screen {
  image: string;
  title: string;
  desc: string;
}

interface InkScreenProps {
  screens: Screen[];
  activeDotColor?: string;
  inactiveDotColor?: string;
  bgColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
  titleStyle?: object;
  descStyle?: object;
  imageStyle?: object;
  onNext?: (index: number) => void;
  onPrevious?: (index: number) => void;
  onDone?: () => void;
}

const InkScreen: React.FC<InkScreenProps> = ({
  screens,
  activeDotColor = '#4A90E2',
  inactiveDotColor = '#3E3E3E',
  bgColor = '#0F0F0F',
  buttonBgColor = '#4A90E2',
  buttonTextColor = '#FFF',
  titleStyle,
  descStyle,
  imageStyle,
  onNext,
  onPrevious,
  onDone,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<Screen>>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
  ).current;

  const viewabilityConfig: ViewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const handleNext = () => {
    if (currentIndex < screens.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      onNext?.(nextIndex);
    } else {
      onDone?.();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      flatListRef.current?.scrollToIndex({ index: prevIndex, animated: true });
      onPrevious?.(prevIndex);
    }
  };

  const renderItem = ({ item }: { item: Screen }) => (
    <View style={styles.slide}>
      <Image source={{ uri: item.image }} style={[styles.image, imageStyle]} />
      <Text style={[styles.title, titleStyle]}>{item.title}</Text>
      <Text style={[styles.description, descStyle]}>{item.desc}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <FlatList
        ref={flatListRef}
        data={screens}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => i.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />
      <View style={styles.footer}>
        <View style={styles.pagination}>
          {screens.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === currentIndex ? activeDotColor : inactiveDotColor,
                },
              ]}
            />
          ))}
        </View>
        <View style={styles.buttonContainer}>
          {currentIndex > 0 && (
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#2A2A2A' }]}
              onPress={handlePrevious}
            >
              <Text style={[styles.buttonText, { color: buttonTextColor }]}>
                Previous
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: buttonBgColor }]}
            onPress={handleNext}
          >
            <Text style={[styles.buttonText, { color: buttonTextColor }]}>
              {currentIndex === screens.length - 1 ? 'Continue' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  slide: {
    width,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: width * 0.8,
    height: height * 0.35,
    resizeMode: 'contain',
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#AAA',
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingVertical: 25,
    borderTopColor: '#333',
    alignItems: 'center',
  },
  pagination: { flexDirection: 'row', marginBottom: 15 },
  dot: { width: 10, height: 10, borderRadius: 5, marginHorizontal: 5 },
  buttonContainer: {
    marginBottom: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '85%',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    elevation: 3,
  },
  buttonText: { fontSize: 15, fontWeight: '600' },
});

export default InkScreen;
