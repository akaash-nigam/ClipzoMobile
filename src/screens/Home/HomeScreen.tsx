import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTemplateStore } from '../../store/useTemplateStore';
import { useAuthStore } from '../../store/useAuthStore';
import { COLORS, TEMPLATE_CATEGORIES } from '../../constants';
import { Template } from '../../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { user } = useAuthStore();
  const { featuredTemplates, fetchTemplates, isLoading, setSelectedCategory } =
    useTemplateStore();

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleCategoryPress = (categoryId: string) => {
    setSelectedCategory(categoryId as any);
    navigation.navigate('Templates');
  };

  const handleTemplatePress = (template: Template) => {
    navigation.navigate('TemplateDetail', { templateId: template.id });
  };

  const handleCreateNew = () => {
    navigation.navigate('Editor', {});
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name || 'Guest'}!</Text>
          <Text style={styles.subtitle}>Create stunning visuals today</Text>
        </View>
        {!user?.isPremium && (
          <TouchableOpacity
            style={styles.premiumBadge}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={styles.premiumText}>Go Premium</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Create New Button */}
      <TouchableOpacity style={styles.createButton} onPress={handleCreateNew}>
        <Text style={styles.createIcon}>+</Text>
        <Text style={styles.createText}>Create New Design</Text>
      </TouchableOpacity>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
        >
          {TEMPLATE_CATEGORIES.map(category => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => handleCategoryPress(category.id)}
            >
              <View style={styles.categoryIcon}>
                <Text style={styles.categoryIconText}>
                  {category.icon[0].toUpperCase()}
                </Text>
              </View>
              <Text style={styles.categoryLabel}>{category.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Templates */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Templates</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Templates')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading templates...</Text>
          </View>
        ) : (
          <View style={styles.templatesGrid}>
            {featuredTemplates.map(template => (
              <TouchableOpacity
                key={template.id}
                style={styles.templateCard}
                onPress={() => handleTemplatePress(template)}
              >
                <Image
                  source={{ uri: template.thumbnail }}
                  style={styles.templateImage}
                  resizeMode="cover"
                />
                {template.isPremium && (
                  <View style={styles.premiumLabel}>
                    <Text style={styles.premiumLabelText}>PRO</Text>
                  </View>
                )}
                <View style={styles.templateInfo}>
                  <Text style={styles.templateTitle} numberOfLines={1}>
                    {template.title}
                  </Text>
                  <Text style={styles.templateCategory}>{template.category}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>1000+</Text>
          <Text style={styles.statLabel}>Templates</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12+</Text>
          <Text style={styles.statLabel}>Languages</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>₹29</Text>
          <Text style={styles.statLabel}>Per Month</Text>
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.text,
    opacity: 0.6,
    marginTop: 4,
  },
  premiumBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  premiumText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  createIcon: {
    fontSize: 24,
    color: COLORS.white,
    fontWeight: 'bold',
    marginRight: 8,
  },
  createText: {
    fontSize: 16,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  seeAll: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  categoriesScroll: {
    paddingLeft: 20,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 16,
    width: 80,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: COLORS.gray,
  },
  categoryIconText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  categoryLabel: {
    fontSize: 12,
    color: COLORS.text,
    textAlign: 'center',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: COLORS.text,
    opacity: 0.6,
  },
  templatesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  templateCard: {
    width: CARD_WIDTH,
    margin: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  templateImage: {
    width: '100%',
    height: CARD_WIDTH,
  },
  premiumLabel: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  premiumLabelText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  templateInfo: {
    padding: 12,
  },
  templateTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  templateCategory: {
    fontSize: 12,
    color: COLORS.text,
    opacity: 0.6,
    textTransform: 'capitalize',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.text,
    opacity: 0.6,
  },
  bottomSpacer: {
    height: 20,
  },
});
