import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import {COLORS} from '../../constants';

export default function EditorScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const {templateId} = route.params || {};

  const handleExport = () => {
    Alert.alert('Export', 'Coming soon: Export as PNG/JPG');
  };

  const handleShare = () => {
    Alert.alert('Share', 'Coming soon: Share to WhatsApp/Instagram');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerButton}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editor</Text>
        <TouchableOpacity onPress={handleExport}>
          <Text style={styles.headerButton}>✓</Text>
        </TouchableOpacity>
      </View>

      {/* Canvas Area */}
      <View style={styles.canvas}>
        <View style={styles.canvasPlaceholder}>
          <Text style={styles.placeholderText}>
            Canvas Editor{'\n'}(Template ID: {templateId || 'New Design'})
          </Text>
          <Text style={styles.placeholderSubtext}>
            Advanced editor with layers,{'\n'}text, images, and more coming soon!
          </Text>
        </View>
      </View>

      {/* Toolbar */}
      <View style={styles.toolbar}>
        <ToolbarButton icon="T" label="Text" />
        <ToolbarButton icon="🖼" label="Image" />
        <ToolbarButton icon="🎨" label="Color" />
        <ToolbarButton icon="↔" label="Resize" />
        <ToolbarButton icon="✂" label="Crop" />
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
          <Text style={styles.actionButtonText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.primaryAction]} onPress={handleExport}>
          <Text style={[styles.actionButtonText, styles.primaryActionText]}>Export</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const ToolbarButton = ({icon, label}: {icon: string; label: string}) => (
  <TouchableOpacity style={styles.toolbarButton}>
    <Text style={styles.toolbarIcon}>{icon}</Text>
    <Text style={styles.toolbarLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background},
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 50, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.gray},
  headerButton: {fontSize: 24, color: COLORS.text, padding: 8},
  headerTitle: {fontSize: 18, fontWeight: 'bold', color: COLORS.text},
  canvas: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20},
  canvasPlaceholder: {backgroundColor: COLORS.white, padding: 40, borderRadius: 16, borderWidth: 2, borderColor: COLORS.gray, borderStyle: 'dashed', alignItems: 'center'},
  placeholderText: {fontSize: 16, fontWeight: 'bold', color: COLORS.text, textAlign: 'center', marginBottom: 8},
  placeholderSubtext: {fontSize: 12, color: COLORS.text, opacity: 0.6, textAlign: 'center'},
  toolbar: {flexDirection: 'row', backgroundColor: COLORS.white, borderTopWidth: 1, borderTopColor: COLORS.gray, padding: 8},
  toolbarButton: {flex: 1, alignItems: 'center', padding: 8},
  toolbarIcon: {fontSize: 24, marginBottom: 4},
  toolbarLabel: {fontSize: 10, color: COLORS.text},
  actions: {flexDirection: 'row', padding: 16, backgroundColor: COLORS.white, gap: 12},
  actionButton: {flex: 1, paddingVertical: 16, borderRadius: 12, alignItems: 'center', backgroundColor: COLORS.gray},
  actionButtonText: {fontSize: 16, fontWeight: 'bold', color: COLORS.text},
  primaryAction: {backgroundColor: COLORS.primary},
  primaryActionText: {color: COLORS.white},
});
