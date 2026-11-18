import useAppLayout, { fitMedia } from '../hooks/useAppLayout';
import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import GuageView from '../components/GuageView';
import { useLocalSearchParams } from 'expo-router';
import useIsMobileWeb from '../hooks/useIsMobileWeb';

const NAVBAR_HEIGHT = Platform.OS === 'ios' ? 44 : 56;

interface VideoItemProps {
  id: string;
  title: string;
  lastModified: string;
}

const VideoPlayerItem = () => {
  const appLayout = useAppLayout();
  const { orientation, width, height } = appLayout;
  const { width: videoWidth, height: videoHeight } = fitMedia(width, Math.max(0, height - 120));
  console.log("VideoPlayerItem");
  const { id } = useLocalSearchParams<{ id: string }>(); // Get the video ID from the URL

  const isMobileWeb = useIsMobileWeb();

  const NAVBAR_HEIGHT = Platform.OS === 'ios' ? 80 : 56;


  console.log("id", id);
  console.log("videoWidth", (orientation === 'LANDSCAPE' ? (((width * 9 / 16) - NAVBAR_HEIGHT) * 16 / 9) : width), "VideoHeight", videoHeight)

  return (
    <View style={{flex: (orientation === 'PORTRAIT') ? 1 : undefined, justifyContent: 'center'}}>
    <GuageView>
      <View style={styles.centeredContent}>
        <YoutubePlayer
          height={videoHeight}
          width={videoWidth}
          play={true}
          videoId={id}
        />
      </View>
      </GuageView>
    </View>
  );

};
const styles = StyleSheet.create({
  textContainer: {
    flex: 1,
  },
  centeredContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default VideoPlayerItem;
