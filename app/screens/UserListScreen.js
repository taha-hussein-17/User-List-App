// src/screens/UserListScreen.js
import React, { useEffect, useCallback, useMemo } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import { fetchUsers, loadUsersFromCache, setSearchQuery, loadMore, applyFilters } from '../store/usersSlice';

const UserListScreen = () => {
  const dispatch = useDispatch();
  const { visibleUsers, status, error, page, allUsers, searchQuery } = useSelector(state => state.users);

  useEffect(() => {
    (async () => {
      await dispatch(loadUsersFromCache());
      dispatch(fetchUsers());
    })();
  }, [dispatch]);

  useEffect(() => {
    dispatch(applyFilters());
  }, [allUsers, page, searchQuery, dispatch]);

  const onChangeSearch = useCallback((text) => {
    dispatch(setSearchQuery(text));
  }, [dispatch]);

  const renderItem = useCallback(({ item }) => <UserCard user={item} />, []);
  const keyExtractor = useCallback((item) => String(item.id), []);

  const onLoadMore = () => dispatch(loadMore());

  const hasMore = useMemo(() => visibleUsers.length < allUsers.length, [visibleUsers, allUsers]);

  return (
    <LinearGradient
      colors={['#edf7feff',  '#8cc2ffff']}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.overlay}>
        <SearchBar value={searchQuery} onChangeText={onChangeSearch} />
        {status === 'loading' && visibleUsers.length === 0 ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        ) : error && visibleUsers.length === 0 ? (
          <View style={styles.center}>
            <Text style={{ color: 'red' }}>{error}</Text>
          </View>
        ) : (
          <>
            <FlatList
              data={visibleUsers}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              initialNumToRender={5}
              maxToRenderPerBatch={10}
              windowSize={11}
              removeClippedSubviews={true}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
              ListEmptyComponent={() => (
                <View style={styles.center}>
                  <Text style={{ color: '#fff' }}>No users found.</Text>
                </View>
              )}
            />
            <View style={styles.footer}>
              {status === 'loading' && visibleUsers.length > 0 ? (
                <ActivityIndicator color="#fff" />
              ) : hasMore ? (
                <TouchableOpacity style={styles.loadMoreBtn} onPress={onLoadMore}>
                  <Text style={styles.loadMoreText}>Load More</Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.endText}>No more users</Text>
              )}
            </View>
          </>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  footer: { padding: 16, alignItems: 'center' },
  loadMoreBtn: {
    backgroundColor: 'rgba(0,123,255,0.9)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3
  },
  loadMoreText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  endText: { color: '#fff', fontSize: 14 }
});

export default UserListScreen;
