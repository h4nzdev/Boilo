import React, { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import HomeScreen from "./components/views/HomeScreen";
import TimerScreen from "./components/views/TimerScreen";

const App = () => {
  const [currentScreen, setCurrentScreen] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleSelectRecipe = (key, recipe) => {
    setSelectedRecipe(recipe);
    setCurrentScreen("timer");
  };

  const handleBackToHome = () => {
    setCurrentScreen("home");
    setSelectedRecipe(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F0F" />
      {currentScreen === "home" ? (
        <HomeScreen onSelectRecipe={handleSelectRecipe} />
      ) : (
        <TimerScreen recipe={selectedRecipe} onBack={handleBackToHome} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0F0F0F",
  },
});

export default App;
