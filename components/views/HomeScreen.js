import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  Dimensions
} from 'react-native';
import { PRESET_RECIPES } from '../models/RecipeModel';
import CustomTimerModal from './CustomTimerModal';

const { height } = Dimensions.get('window');

const HomeScreen = ({ onSelectRecipe }) => {
  const [customModalVisible, setCustomModalVisible] = useState(false);

  const handleCustomTimer = (recipe) => {
    onSelectRecipe('custom', recipe);
  };

  return (
    <View style={styles.screenContainer}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Cooking Timer</Text>
          <Text style={styles.subtitle}>Select your preset or create custom timer</Text>
        </View>
        
        <TouchableOpacity
          style={[styles.recipeCard, styles.customTimerCard]}
          onPress={() => setCustomModalVisible(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.recipeIcon}>⏰</Text>
          <Text style={styles.recipeName}>Custom Timer</Text>
          <Text style={styles.recipeTime}>Set your own time</Text>
        </TouchableOpacity>

        <View style={styles.recipeGrid}>
          {Object.entries(PRESET_RECIPES).map(([key, recipe]) => (
            <TouchableOpacity
              key={key}
              style={[styles.recipeCard, { borderLeftWidth: 4, borderLeftColor: recipe.color }]}
              onPress={() => onSelectRecipe(key, recipe)}
              activeOpacity={0.8}
            >
              <View style={styles.recipeCardContent}>
                <Text style={styles.recipeIcon}>{recipe.icon}</Text>
                <View style={styles.recipeInfo}>
                  <Text style={styles.recipeName}>{recipe.name}</Text>
                  <Text style={styles.recipeTime}>
                    {Math.floor(recipe.time / 60)}m {recipe.time % 60}s
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      <CustomTimerModal
        visible={customModalVisible}
        onClose={() => setCustomModalVisible(false)}
        onStart={handleCustomTimer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 20 : 10,
    minHeight: height - 100,
  },
  headerContainer: {
    marginBottom: 30,
    paddingTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '300',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 1,
    textShadowColor: 'rgba(255, 255, 255, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 15,
    color: '#A0A0A0',
    textAlign: 'center',
    fontWeight: '400',
  },
  recipeGrid: {
    paddingBottom: 20,
  },
  recipeCard: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    marginVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  customTimerCard: {
    backgroundColor: '#2A1A3A',
    borderColor: '#8B5CF6',
    borderWidth: 2,
    alignItems: 'center',
    marginBottom: 25,
  },
  recipeCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recipeIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  recipeInfo: {
    flex: 1,
  },
  recipeName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  recipeTime: {
    fontSize: 14,
    color: '#B0B0B0',
    fontWeight: '400',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default HomeScreen;
