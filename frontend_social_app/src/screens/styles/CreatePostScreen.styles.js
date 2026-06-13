import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2FF',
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

  topBarTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },

  cancelBtn: {
    fontSize: 15,
    color: '#94A3B8',
    fontWeight: '500',
  },

  publishBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
  },

  publishBtnDisabled: {
    opacity: 0.6,
  },

  publishBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
  },

  content: {
    padding: 20,
    flex: 1,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  fieldGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  titleInput: {
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    backgroundColor: '#F8FAFC',
  },

  contentInput: {
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: '#1E293B',
    backgroundColor: '#F8FAFC',
    minHeight: 140,
    textAlignVertical: 'top',
  },

  inputFocused: {
    borderColor: '#2563EB',
    backgroundColor: '#FFF',
  },

  charCount: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'right',
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 4,
  },

  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },

  toggleLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1E293B',
  },

  toggleSubLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
});
