import React from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity, ScrollView} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import {useTemplateStore} from '../../store/useTemplateStore';
import {COLORS} from '../../constants';

export default function TemplateDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const {templateId} = route.params;
  const {getTemplateById} = useTemplateStore();

  const template = getTemplateById(templateId);

  if (!template) {
    return (
      <View style={styles.container}>
        <Text>Template not found</Text>
      </View>
    );
  }

  const handleCustomize = () => {
    navigation.navigate('Editor', {templateId: template.id});
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{uri: template.thumbnail}} style={styles.image} />

        <View style={styles.content}>
          <Text style={styles.title}>{template.title}</Text>
          <Text style={styles.category}>{template.category}</Text>

          {template.isPremium && (
            <View style={styles.premiumBadge}>
              <Text style={styles.premiumText}>Premium Template</Text>
            </View>
          )}

          <View style={styles.tags}>
            {template.tags.map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.customizeButton} onPress={handleCustomize}>
          <Text style={styles.customizeText}>Customize This Template</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background},
  image: {width: '100%', height: 400},
  content: {padding: 20},
  title: {fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: 8},
  category: {fontSize: 14, color: COLORS.text, opacity: 0.6, marginBottom: 16, textTransform: 'capitalize'},
  premiumBadge: {backgroundColor: COLORS.secondary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 16},
  premiumText: {color: COLORS.white, fontSize: 12, fontWeight: 'bold'},
  tags: {flexDirection: 'row', flexWrap: 'wrap'},
  tag: {backgroundColor: COLORS.gray, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginRight: 8, marginBottom: 8},
  tagText: {fontSize: 12, color: COLORS.text},
  footer: {padding: 20, backgroundColor: COLORS.white, borderTopWidth: 1, borderTopColor: COLORS.gray},
  customizeButton: {backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: 12, alignItems: 'center'},
  customizeText: {fontSize: 16, fontWeight: 'bold', color: COLORS.white},
});
