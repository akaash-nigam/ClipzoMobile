import React, {useEffect} from 'react';
import {View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {COLORS} from '../../constants';
import {useDesignStore} from '../../store/useDesignStore';
import {DesignProject} from '../../types';

export default function MyDesignsScreen() {
  const navigation = useNavigation<any>();
  const {designs, isLoading, fetchDesigns} = useDesignStore();

  useEffect(() => {
    fetchDesigns();
  }, []);

  const renderDesignItem = ({item}: {item: DesignProject}) => (
    <TouchableOpacity
      style={styles.designCard}
      onPress={() => navigation.navigate('Editor', {designId: item.id})}>
      <Image source={{uri: item.thumbnail}} style={styles.thumbnail} />
      <View style={styles.designInfo}>
        <Text style={styles.designTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.designDate}>
          {new Date(item.updatedAt).toLocaleDateString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Designs</Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Designs</Text>
      </View>
      {designs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No designs yet</Text>
          <Text style={styles.emptySubtext}>Your saved designs will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={designs}
          renderItem={renderDesignItem}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContainer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background},
  header: {paddingTop: 50, paddingBottom: 16, paddingHorizontal: 20, backgroundColor: COLORS.white},
  headerTitle: {fontSize: 24, fontWeight: 'bold', color: COLORS.text},
  loadingContainer: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  emptyContainer: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40},
  emptyText: {fontSize: 18, fontWeight: 'bold', color: COLORS.text, marginBottom: 8},
  emptySubtext: {fontSize: 14, color: COLORS.text, opacity: 0.6, textAlign: 'center'},
  gridContainer: {padding: 16},
  designCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    margin: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  thumbnail: {width: '100%', height: 150, backgroundColor: COLORS.gray},
  designInfo: {padding: 12},
  designTitle: {fontSize: 14, fontWeight: 'bold', color: COLORS.text, marginBottom: 4},
  designDate: {fontSize: 12, color: COLORS.text, opacity: 0.6},
});
