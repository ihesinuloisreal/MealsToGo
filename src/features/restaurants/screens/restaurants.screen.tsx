import React, { useState } from "react";
import { StyleSheet, View } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RestaurantInfoCard } from "../component/restaurant-info-card.component";

export const RestaurantsScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    return (
        <SafeAreaView style={styles.container}>
                <View style={styles.search}>
                  <Searchbar
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                </View>
                <View style= {styles.list}>
                  <RestaurantInfoCard/>
                </View>
                
              </SafeAreaView>
    )
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
 },
 search: {
  padding: 16,
 },
 list: {
  flex:1, 
  backgroundColor: 'blue', 
  padding: 16
 }
});