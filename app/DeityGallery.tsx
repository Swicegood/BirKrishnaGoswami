import useAppLayout from '../hooks/useAppLayout';
import React, { useState, useEffect } from 'react';
import { FlatList, Image, TouchableOpacity, Platform
  , ScrollView, View
 } from 'react-native';
import { Link } from 'expo-router';
import { getAllFiles } from './api/apiWrapper';
import placeholderImage from '../assets/images/placeholder-podq8jasdkjc0jdfrw96hbgsm3dx9f5s9dtnqlglf4.png'; // replace with your placeholder image path
import GuageView from '../components/GuageView';
import useIsMobileWeb from '../hooks/useIsMobileWeb';

// Function to split array into chunks
const chunkArray = (myArray: string[], chunk_size: number): string[][] => {
  let index = 0;
  const arrayLength = myArray.length;
  const tempArray = [];

  for (index = 0; index < arrayLength; index += chunk_size) {
    const myChunk = myArray.slice(index, index + chunk_size);
    tempArray.push(myChunk);
  }

  return tempArray;
}

const GalleryComponent = () => {
  const appLayout = useAppLayout();
  const { height, width, orientation } = appLayout;
  const [initialImage] = useState(0);
  const numColumns = appLayout.columns;
  const placeholderImages = new Array(15).fill(placeholderImage); // Create an array of 15 placeholder images
  const [images, setImages] = useState(placeholderImages); // Set the initial state to the placeholder images

  const isMobileWeb = useIsMobileWeb();



  useEffect(() => {
    getAllFiles('deityList', 'deities').then((data) => {
      setImages(data.length ? data : placeholderImages); // If data is fetched, set images to data. Otherwise, keep the placeholder images.
    });
  }
    , []);

  useEffect(() => {
    getAllFiles('deityList', 'deities').then((data) => {
      setImages(data);
    });
  }, []);

  const renderContent = () => (
    <FlatList
      data={chunkArray(images, 15)}
      numColumns={numColumns}
      key={numColumns}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <Link href={{ pathname: "./GalleryScreen", params: { imageChunk: item } }} asChild>
          <TouchableOpacity>
            <Image
              defaultSource={placeholderImage}
              source={{ uri: String(item[0]) }}
              style={{ width: width / numColumns, height: 200 }}
            />
          </TouchableOpacity>
        </Link>
      )}
    />
  );

  return (
    <GuageView>
      {Platform.OS === 'web' ? (
        <ScrollView style={{ height: '100vh' }}>
          <View style={{ minHeight: '100%' }}>
            {renderContent()}
          </View>
        </ScrollView>
      ) : (
        renderContent()
      )}
    </GuageView>
  );
};

export default GalleryComponent;
