import useAppLayout from '../hooks/useAppLayout';
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity,
  SafeAreaView, ScrollView, Platform } from 'react-native';
import { Link } from 'expo-router';
import GuageView from '../components/GuageView';

const AudioStartScreen: React.FC = () => {
  const appLayout = useAppLayout();
  const { orientation, width, height } = appLayout;


  useEffect(() => {
    if (Platform.OS === 'web') {
      // Apply styles to force scrollbars on web
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    }
  }, []);

  const scrollViewStyle = Platform.OS === 'web'
    ? { height: '100vh', overflowY: 'scroll' as 'scroll' }
    : styles.scrollViewStyle;

  return (
    <SafeAreaView style={styles.safeArea}>
      <GuageView>
        {orientation === 'PORTRAIT' ? (
          <ScrollView style={scrollViewStyle}>
            <View>
              <Image
                source={require('../assets/images/Audio_Lectures.png')}
                style={{
                  width: width,
                  height: width * 0.4,
                  resizeMode: (Platform.OS === 'web' || appLayout.isExpanded) ? 'contain' : 'cover'
                }}
              />
            </View>
            <View style={styles.content}>
              <Link href="./YearScreen" asChild>
                <TouchableOpacity style={styles.card}>
                  <Image
                    source={require('../assets/images/By-Year.png')}
                    resizeMode="cover"
                    style={styles.cardImage}
                  />
                  <Text style={styles.cardText}>BY-YEAR</Text>
                </TouchableOpacity>
              </Link>
              <Link href="./FolderScreen" asChild>
                <TouchableOpacity style={styles.card}>
                  <Image
                    source={require('../assets/images/By-Book.png')}
                    resizeMode="cover"
                    style={styles.cardImage}
                  />
                  <Text style={styles.cardText}>BY-BOOK</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </ScrollView>
        ) : (
          <ScrollView style={scrollViewStyle} contentContainerStyle={styles.landscapeContainer}>
            <View style={styles.landscapeImageContainer}>
              <Image
                source={require('../assets/images/Audio_Lectures.png')}
                style={{
                  width: width * 0.5,
                  height: '30%',
                  resizeMode: (Platform.OS === 'web' || appLayout.isExpanded) ? 'contain' : 'cover'
                }}
              />
            </View>
            <View style={styles.landscapeContent}>
              <Link href="./YearScreen" asChild>
                <TouchableOpacity style={styles.landscapeCard}>
                  <Image
                    source={require('../assets/images/By-Year.png')}
                    resizeMode="cover"
                    style={{...styles.landscapeCardImage,
                      height: appLayout.isExpanded ? height * 0.3 : height * 0.125}}
                  />
                  <Text style={styles.cardText}>BY-YEAR</Text>
                </TouchableOpacity>
              </Link>
              <Link href="./FolderScreen" asChild>
                <TouchableOpacity style={styles.landscapeCard}>
                  <Image
                    source={require('../assets/images/By-Book.png')}
                    resizeMode="cover"
                    style={{...styles.landscapeCardImage,
                      height: appLayout.isExpanded ? height * 0.3 : height * 0.125}}
                  />
                  <Text style={styles.cardText}>BY-BOOK</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </ScrollView>
        )}
      </GuageView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollViewStyle: {},
  content: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    elevation: 3,
    shadowOffset: { width: 1, height: 1 },
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  cardImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  cardText: {
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10,
    fontSize: 18,
    color: 'maroon',
  },
  landscapeContainer: {
    flexDirection: 'row',
    height: '100%',
  },
  landscapeImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  landscapeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  landscapeCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 8,
    width: '100%',
    elevation: 3,
    shadowOffset: { width: 1, height: 1 },
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  landscapeCardImage: {
    width: '100%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
});

export default AudioStartScreen;
