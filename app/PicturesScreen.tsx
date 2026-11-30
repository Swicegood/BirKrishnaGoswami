import useAppLayout from '../hooks/useAppLayout';
import React, { useState, useEffect } from 'react';
import { FlatList, Image, TouchableOpacity, Platform, ScrollView, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import { getAllFiles } from './api/apiWrapper';
import placeholderImage from '../assets/images/placeholder-podq8jasdkjc0jdfrw96hbgsm3dx9f5s9dtnqlglf4.png';
import GuageView from '../components/GuageView';

// Function to split array into chunks
const chunkArray = (myArray: string[], chunk_size: number): string[][] => {
  let index = 0;
  const arrayLength = myArray.length;
  const tempArray: string[][] = [];

  for (index = 0; index < arrayLength; index += chunk_size) {
    const myChunk = myArray.slice(index, index+chunk_size);
    tempArray.push(myChunk);
  }

  return tempArray;
}

const PicturesScreen = () => {
  const appLayout = useAppLayout();
  const { width, orientation } = appLayout;
  const { id } = useLocalSearchParams<{ id: string }>();
  const placeholderImages: string[] = new Array(15).fill(placeholderImage);
  const [images, setImages] = useState<string[]>(placeholderImages);
  const numColumns = appLayout.columns;



  useEffect(() => {
    let isMounted = true;

    getAllFiles('imageList', 'imageFiles').then((data: string[]) => {
      if (isMounted) {
        setImages(data.length ? data.filter(item => item.includes(id)) : placeholderImages);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const renderContent = () => (
    <FlatList
      data={chunkArray(images, 15)}
      numColumns={numColumns}
      key={numColumns}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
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

export default PicturesScreen;
