
import { StyleSheet, Text } from 'react-native';
import { Card } from 'react-native-paper';

const restaurant = {
    name: 'Farmhouse Kitchen Thai Cuisine',
    icon: 'https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png',
    photo: 'https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=',
    address: '123 Main Street',
    isOpenNow: true,
    rating: 4,
    isClosedTemporarily: false,

}

export const RestaurantInfoCard = () => {
    const { name, icon, photo, address, isOpenNow, rating, isClosedTemporarily } = restaurant;
    return (
        <Card elevation={5} style={styles.card}>
            <Card.Cover source={{ uri: photo }} style={styles.cover} />
              <Text style={styles.title}>{name}</Text>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        marginBottom: 16,
    },
    cover: {
        padding: 20,
        backgroundColor: 'transparent',
    },
    title: {
        padding: 16,
    },
})