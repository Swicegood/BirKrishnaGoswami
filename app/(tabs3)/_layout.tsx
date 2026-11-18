import useAppLayout, { appScreenLayout } from '../../hooks/useAppLayout';
import React, { useState } from 'react';
import { FontAwesome } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { View, Image, Platform   } from 'react-native';
import GuageView from '../../components/GuageView';

export default function TabLayout() {
  const appLayout = useAppLayout();
  const { orientation, width, height } = appLayout;



  const getImageWidth = () => {
    if (appLayout.isExpanded || Platform.OS === 'web') {
      if (orientation === 'LANDSCAPE') {
        return width * 0.6;
      }
      return width;
    }
    if (orientation === 'LANDSCAPE') {
      return width * 0.33;
    }
    return width;
  }

  const getImageHeight = () => {
    if (appLayout.isExpanded || Platform.OS === 'web') {
      return getImageWidth() * .346;
    }
    if (orientation === 'LANDSCAPE') {
      return getImageWidth() * .346;
    }
    return 160;
  }

  return (
    <View style={{ flex: 1 }}>
      <GuageView>
        {(orientation === 'PORTRAIT' ? (
          <Image source={require('../../assets/images/Vyasa_Puja.png')} style={{ width: getImageWidth(), height: getImageHeight(), resizeMode: 'cover' }} />
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ backgroundColor: '#E53935', width: (width - getImageWidth()) / 2, height: getImageHeight() }} />
            <Image source={require('../../assets/images/Vyasa_Puja.png')} style={{ width: getImageWidth(), height: getImageHeight(), resizeMode: 'cover' }} />
            <View style={{ backgroundColor: '#E53935', width: (width - getImageWidth()) / 2, height: getImageHeight() }} />
          </View>
        ))}
      </GuageView>
      <View style={{ flex: 1 }}>
        <Tabs screenLayout={appScreenLayout} screenOptions={{ tabBarActiveTintColor: 'red' }}>
          <Tabs.Screen
            name="VPBooksScreen"
            options={{
              title: 'EBooks',
              tabBarIcon: ({ color }) => <FontAwesome size={28} name="book" color={color} />,
              headerShown: false,
            }}
          />
          <Tabs.Screen
            name="VPPlaylistScreen"
            options={{
              title: 'Playlist',
              tabBarIcon: ({ color }) => <Entypo size={28} name="youtube" color={color} />,
              headerShown: false,
            }}
          />
        </Tabs>
      </View>
    </View>
  );
}
