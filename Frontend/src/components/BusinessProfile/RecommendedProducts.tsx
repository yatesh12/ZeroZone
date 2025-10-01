import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';

const RecommendedProducts = () => {
  const products = [
    { id: '1', name: 'Product 1', price: '$20', image: 'https://m.media-amazon.com/images/I/61Qto9Vl3OL._SY879_.jpg' },
    { id: '2', name: 'Product 2', price: '$25', image: 'https://m.media-amazon.com/images/I/61NhZRbrEAL._SY879_.jpg' },
    { id: '3', name: 'Product 3', price: '$30', image: 'https://m.media-amazon.com/images/I/71kZbR82gNL._SY879_.jpg' },
    { id: '4', name: 'Product 4', price: '$22', image: 'https://m.media-amazon.com/images/I/51kBr7aCqgL._SY879_.jpg' },
  ];

  const renderProduct = ({ item }) => (
    <TouchableOpacity style={styles.productItem}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recommended Products</Text>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  productItem: {
    marginRight: 16,
    width: 140,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom:10,
  },
  productImage: {
    width: 120,
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    color: '#007AFF',
  },
});

export default RecommendedProducts;

