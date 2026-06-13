import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { createPost } from '../services/postService';
import styles from './styles/CreatePostScreen.styles';
import { extractErrorMessage } from '../utils/errorHelper';

const MAX_CONTENT = 500;

export default function CreatePostScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(true);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const navigation = useNavigation();

  const handlePublish = async () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter a title for your post.');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Missing content', 'Please write something for your post.');
      return;
    }
    setLoading(true);
    try {
      await createPost(title.trim(), content.trim(), published);
      navigation.goBack();
    } catch (error) {
      const errorMessage = extractErrorMessage(error, 'Something went wrong.');
      Alert.alert('Failed to post', errorMessage);
      console.error('Create post error:', error);
    } finally {
      setLoading(false);
    }
  };

  const isReady = title.trim().length > 0 && content.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} disabled={loading}>
          <Text style={styles.cancelBtn}>Cancel</Text>
        </TouchableOpacity>

        <Text style={styles.topBarTitle}>New Post</Text>

        <TouchableOpacity
          style={[styles.publishBtn, (!isReady || loading) && styles.publishBtnDisabled]}
          onPress={handlePublish}
          disabled={!isReady || loading}
        >
          {loading
            ? <ActivityIndicator color="#FFF" size="small" />
            : <Text style={styles.publishBtnText}>Publish</Text>
          }
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              placeholder="What's on your mind?"
              placeholderTextColor="#B0B8C1"
              style={[styles.titleInput, focusedField === 'title' && styles.inputFocused]}
              value={title}
              onChangeText={setTitle}
              onFocus={() => setFocusedField('title')}
              onBlur={() => setFocusedField(null)}
              returnKeyType="next"
              maxLength={120}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Content</Text>
            <TextInput
              placeholder="Share your thoughts..."
              placeholderTextColor="#B0B8C1"
              style={[styles.contentInput, focusedField === 'content' && styles.inputFocused]}
              value={content}
              onChangeText={(text) => setContent(text.slice(0, MAX_CONTENT))}
              onFocus={() => setFocusedField('content')}
              onBlur={() => setFocusedField(null)}
              multiline
              blurOnSubmit={false}
            />
            <Text style={styles.charCount}>{content.length} / {MAX_CONTENT}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.toggleRow}>
            <View>
              <Text style={styles.toggleLabel}>Publish publicly</Text>
              <Text style={styles.toggleSubLabel}>Visible to everyone on the feed</Text>
            </View>
            <Switch
              value={published}
              onValueChange={setPublished}
              trackColor={{ false: '#E2E8F0', true: '#BFDBFE' }}
              thumbColor={published ? '#2563EB' : '#94A3B8'}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
