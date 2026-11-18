import useAppLayout from '../hooks/useAppLayout';
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  ActivityIndicator, FlatList, Linking, Platform, ScrollView
} from 'react-native';
import { collection, query, getDocs } from "firebase/firestore";
import { db } from './api/firebase';
import placeholderImage from '../assets/images/placeholder-podq8jasdkjc0jdfrw96hbgsm3dx9f5s9dtnqlglf4.png';
import { Link } from 'expo-router';
import GuageView from '../components/GuageView';
import useIsMobileWeb from '../hooks/useIsMobileWeb';

interface Book {
  key: string;
  title: string;
  imgurl: string;
  buyurl: string;
}

const PurchaseScreen = () => {
  const appLayout = useAppLayout();
  const { orientation, width, height } = appLayout;
  const [data, setData] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const isMobileWeb = useIsMobileWeb();
  const numColumns = appLayout.columns;


  useEffect(() => {
    const fetchBooks = async () => {
      const q = query(collection(db, 'books'));
      const querySnapshot = await getDocs(q);
      const books = querySnapshot.docs.map((doc) => ({
        ...doc.data(),
        key: doc.id
      })) as Book[];
      setData(books);
      setIsLoading(false);
    }

    fetchBooks();
  }, []);

  const getItemDimensions = () => {
    const itemWidth = width / numColumns;
    return { itemWidth, itemHeight: Math.max(220, itemWidth * 1.5) };
  };

  const renderItem = ({ item }: { item: Book }) => {

    const { itemWidth, itemHeight } = getItemDimensions();

    return (

      <View style={[styles.itemContainer, { width: itemWidth, height: itemHeight }]}>
        {(Platform.OS === 'web') ? (
          <React.Fragment>
            <Image
              source={{ uri: item.imgurl } || placeholderImage}
              style={styles.image}
            />
            <Text style={styles.itemText}>{item.title}</Text>
            <TouchableOpacity style={styles.button} onPress={() => Linking.openURL(item.buyurl)}>
              <Text style={styles.buttonText}>PURCHASE BOOK</Text>
            </TouchableOpacity>
          </React.Fragment>
        ) : (
          <View style={{ paddingTop: appLayout.isExpanded && 70}}>
              <TouchableOpacity>
                <Image
                  source={{ uri: item.imgurl || placeholderImage }}
                  style={styles.image}
                />
              </TouchableOpacity>
            <Text style={styles.itemText}>{item.title}</Text>
            <Link href={{ pathname: item.buyurl }} asChild>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>PURCHASE BOOK</Text>
              </TouchableOpacity>
            </Link>
          </View>
        )}
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#ED4D4E" />
      </View>
    );
  }

  const ListComponent = Platform.OS === 'web' ? ScrollView : View;

  return (
    <GuageView>

        <View style={[styles.container, Platform.OS === 'web' && styles.webContainer]}>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.key}
            numColumns={numColumns}
            key={numColumns}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.contentContainer}
            ListFooterComponent={<View style={{ height: 120 }} />}

          />
        </View>
    </GuageView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  webContainer: {
    height: 'calc(100vh - 70px)',
    overflowY: 'auto' as 'auto',
    paddingTop: 20,
  },
  scrollViewContent: {
    paddingHorizontal: 10,
    paddingBottom: 120,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  contentContainer: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemContainer: {
    marginBottom: 40,
    alignItems: 'center',
    paddingRight: 10,
  },
  image: {
    width: '100%',
    height: undefined,
    aspectRatio: 1 / 1.5,
    borderRadius: 10,
  },
  itemText: {
    marginTop: 8,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#ED4D4E',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default PurchaseScreen;
