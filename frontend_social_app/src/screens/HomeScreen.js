import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import styles from './styles/HomeScreen.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCurrentUser } from '../services/authService';
import { getPosts, toggleLike, deletePost } from '../services/postService';
import { removeToken } from '../utils/tokenStorage';
import { getLikedPostIds, saveLikedPostIds } from '../utils/likedStorage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { extractErrorMessage } from '../utils/errorHelper';

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : parts[0][0].toUpperCase();
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function PostCard({ item, liked, isOwner, onToggleLike, onEdit, onDelete }) {
  const { Post, likes } = item;

  const showMenu = () => {
    Alert.alert('Post options', '', [
      { text: 'Edit', onPress: () => onEdit(Post) },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(Post.id) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.postAvatar}>
          <Text style={styles.postAvatarText}>{getInitials(Post.owner?.full_name)}</Text>
        </View>
        <View style={styles.postMeta}>
          <Text style={styles.postAuthor}>{Post.owner?.full_name ?? 'Unknown'}</Text>
          <Text style={styles.postDate}>{formatDate(Post.created_at)}</Text>
        </View>
        {isOwner && (
          <TouchableOpacity style={styles.menuBtn} onPress={showMenu} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.menuIcon}>⋯</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.postTitle}>{Post.title}</Text>
      <Text style={styles.postContent} numberOfLines={3}>{Post.content}</Text>

      <View style={styles.postFooter}>
        <TouchableOpacity style={styles.likesRow} onPress={() => onToggleLike(Post.id)} activeOpacity={0.7}>
          <Text style={[styles.likeIcon, liked && styles.likeIconActive]}>
            {liked ? '♥' : '♡'}
          </Text>
          <Text style={[styles.likesCount, liked && styles.likesCountActive]}>
            {likes} {likes === 1 ? 'like' : 'likes'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [likedPostIds, setLikedPostIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const navigation = useNavigation();
  const mountedOnce = useRef(false);

  useEffect(() => {
    loadAll();
  }, []);

  // Silently refresh posts whenever the screen regains focus (e.g. returning from CreatePost)
  useFocusEffect(
    useCallback(() => {
      if (mountedOnce.current) {
        getPosts().then(setPosts).catch(console.log);
      } else {
        mountedOnce.current = true;
      }
    }, [])
  );

  const loadAll = async () => {
    try {
      const [userData, postsData] = await Promise.all([getCurrentUser(), getPosts()]);
      setUser(userData);
      setPosts(postsData);
      const saved = await getLikedPostIds(userData.id);
      setLikedPostIds(saved);
    } catch (error) {
      console.log(error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const postsData = await getPosts();
      setPosts(postsData);
    } catch (error) {
      console.log(error.response?.data);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handleToggleLike = useCallback(async (postId) => {
    const isLiked = likedPostIds.has(postId);
    const dir = isLiked ? 0 : 1;

    // Build the next liked set upfront so we can use it in both success and 409 paths
    const nextLikedSet = new Set(likedPostIds);
    isLiked ? nextLikedSet.delete(postId) : nextLikedSet.add(postId);

    // Optimistic update
    setLikedPostIds(nextLikedSet);
    setPosts((prev) =>
      prev.map((item) =>
        item.Post.id === postId
          ? { ...item, likes: item.likes + (isLiked ? -1 : 1) }
          : item
      )
    );

    try {
      await toggleLike(postId, dir);
      saveLikedPostIds(user.id, nextLikedSet);
    } catch (error) {
      const status = error.response?.status;

      if (dir === 1 && status === 409) {
        // Post was already liked on the server — heart stays filled (nextLikedSet is correct)
        // but our +1 was wrong (server count already included this like), so revert the count
        setPosts((prev) =>
          prev.map((item) =>
            item.Post.id === postId
              ? { ...item, likes: item.likes - 1 }
              : item
          )
        );
        saveLikedPostIds(user.id, nextLikedSet);
        return;
      }

      // All other errors — revert both heart and count
      setLikedPostIds(likedPostIds);
      setPosts((prev) =>
        prev.map((item) =>
          item.Post.id === postId
            ? { ...item, likes: item.likes + (isLiked ? 1 : -1) }
            : item
        )
      );
      console.log(error.response?.data);
    }
  }, [likedPostIds, user]);

  const handleEdit = useCallback((post) => {
    navigation.navigate('EditPost', { post });
  }, [navigation]);

  const handleDelete = useCallback((postId) => {
    Alert.alert('Delete post', 'Are you sure you want to delete this post?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          // Optimistic remove
          setPosts((prev) => prev.filter((item) => item.Post.id !== postId));
          try {
            await deletePost(postId);
          } catch (error) {
            // Revert on failure
            setPosts((prev) => [...prev]);
            getPosts().then(setPosts).catch(console.log);
            const errorMessage = extractErrorMessage(error, 'Could not delete post.');
            Alert.alert('Error', errorMessage);
          }
        },
      },
    ]);
  }, []);

  const handleLogout = async () => {
    await removeToken();
    navigation.navigate('Login');
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading feed...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.appName}>SocialApp</Text>
          {user && <Text style={styles.greeting}>Hello, {user.full_name?.split(' ')[0]} 👋</Text>}
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutBtnText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.Post.id.toString()}
        renderItem={({ item }) => (
          <PostCard
            item={item}
            liked={likedPostIds.has(item.Post.id)}
            isOwner={item.Post.owner_id === user?.id}
            onToggleLike={handleToggleLike}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#2563EB" />
        }
        ListHeaderComponent={
          <Text style={styles.feedHeading}>Latest Posts</Text>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyText}>No posts yet</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreatePost')}
        activeOpacity={0.85}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

