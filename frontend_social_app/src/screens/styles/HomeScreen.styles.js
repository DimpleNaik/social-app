import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    gap: 12,
  },

  loadingText: {
    fontSize: 14,
    color: '#94A3B8',
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  appName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2563EB',
  },

  greeting: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },

  logoutBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },

  logoutBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#EF4444',
  },

  listContent: {
    padding: 16,
    paddingBottom: 32,
  },

  feedHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
  },

  postCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  postAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  postAvatarText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2563EB',
  },

  postMeta: {
    flex: 1,
  },

  menuBtn: {
    paddingLeft: 8,
  },

  menuIcon: {
    fontSize: 20,
    color: '#94A3B8',
    letterSpacing: 1,
  },

  postAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },

  postDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },

  postTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
  },

  postContent: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },

  postFooter: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },

  likesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  likeIcon: {
    fontSize: 14,
    color: '#94A3B8',
  },

  likeIconActive: {
    color: '#EF4444',
  },

  likesCount: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },

  likesCountActive: {
    color: '#EF4444',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 10,
  },

  emptyIcon: {
    fontSize: 40,
  },

  emptyText: {
    fontSize: 15,
    color: '#94A3B8',
  },

  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },

  fabIcon: {
    fontSize: 28,
    color: '#FFF',
    lineHeight: 32,
  },
});
