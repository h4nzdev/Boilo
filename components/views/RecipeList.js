import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { PRESET_RECIPES } from '../models/RecipeModel';

export const RecipeList = ({ onSelectRecipe }) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {Object.entries(PRESET_RECIPES).map(([key, recipe]) => (
        <TouchableOpacity
          key={key}
          style={[styles.recipeCard, { backgroundColor: recipe.color }]}
          onPress={() => onSelectRecipe(recipe.time)}
        >
          <Text style={styles.recipeIcon}>{recipe.icon}</Text>
          <Text style={styles.recipeName}>{recipe.name}</Text>
          <Text style={styles.recipeTime}>{Math.floor(recipe.time / 60)}m</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
    marginVertical: 10,
  },
  recipeCard: {
    padding: 15,
    borderRadius: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  recipeIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  recipeName: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  recipeTime: {
    color: 'white',
    opacity: 0.8,
  },
});
