import useAppLayout from '../hooks/useAppLayout';
import React, { useState, useEffect } from 'react';
import { FlatList, Image, TouchableOpacity, Platform } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import placeholderImage from '../assets/images/placeholder-podq8jasdkjc0jdfrw96hbgsm3dx9f5s9dtnqlglf4.png'; // replace with your placeholder image path

const GalleryComponent = () => {
  const { width } = useAppLayout();
  const numColumns = Math.max(2, Math.floor(width / 110 / 2) * 2);
  const itemSize = Math.max(1, width / numColumns - 4);
  const { imageChunk } = useLocalSearchParams<{ imageChunk: string }>();

  // Split the string into an array of strings
  const images: string[] = imageChunk.split(',');

  const originalImage = (imageUrl: string) => {
    const originalUrl = imageUrl.replace(/300w/g, '1024w');
    return originalUrl;
  }

  return (
    <FlatList
      data={images}
      numColumns={numColumns}
      key={numColumns} // Add this line
      keyExtractor={(item, index) => index.toString()}
      contentContainerStyle={{ justifyContent: 'center' }}
      renderItem={({ item, index }) => (
        Platform.OS === 'web' ? (
        <Link href={{pathname: "./CustomImageGalleryScreen", params: {imagesSlice: originalImage(imageChunk), index: index.toString()}}} asChild>
          <TouchableOpacity style={{ padding: 2}}>
            <Image defaultSource={placeholderImage} source={{uri: item}} style={{ width: itemSize, height: itemSize }} />
          </TouchableOpacity>
        </Link>
        ) : (
        <Link href={{pathname: "./PhotosScreen", params: {imagesSlice: originalImage(imageChunk), index: index.toString()}}} asChild>
          <TouchableOpacity style={{ padding: 2}}>
            <Image defaultSource={placeholderImage} source={{uri: item}} style={{ width: itemSize, height: itemSize }} />
          </TouchableOpacity>
        </Link>
        )
      )}
    />
  );
};

export default GalleryComponent;
