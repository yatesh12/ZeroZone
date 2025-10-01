import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  FlatList,
  Dimensions,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import RecommendedProducts from './RecommendedProducts';
import CustomerReviews from './CustomerReviews';
import { styles } from '../../styles/ProductDetalsStyles';

const ProductDetails = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('About Item');

  const productImages = [
    'https://m.media-amazon.com/images/I/71NTY0VjIyL._SX679_.jpg',
    'https://m.media-amazon.com/images/I/71M9FlrJzFL._SX679_.jpg',
    'https://m.media-amazon.com/images/I/71wAfSI9HXL._SX679_.jpg',
    'https://m.media-amazon.com/images/I/71EpYTHV3NL._SX679_.jpg',
  ];

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['Apricot', 'Black', 'Navy', 'Grey'];

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.navigate('BusinessProfile')}>
        <Icon name="arrow-left" size={24} color="#000" />
      </TouchableOpacity>
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="heart" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="share-2" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartButton}>
          <Icon name="shopping-cart" size={24} color="#000" />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>1</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderImageGallery = () => (
    <View style={styles.imageContainer}>
      <Image source={{ uri: productImages[selectedImage] }} style={styles.mainImage} />
      <View style={styles.thumbnailContainer}>
        {productImages.map((image, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setSelectedImage(index)}
            style={[
              styles.thumbnail,
              selectedImage === index && styles.selectedThumbnail,
            ]}>
            <Image source={{ uri: image }} style={styles.thumbnailImage} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderProductInfo = () => (
    <View style={styles.productInfo}>
      <Text style={styles.title}>Essentials Men's Short-Sleeve Crewneck T-Shirt</Text>
      <View style={styles.ratingContainer}>
        <View style={styles.stars}>
          <Icon name="star" size={16} color="#FFD700" />
          <Text style={styles.rating}>4.9 Ratings</Text>
        </View>
        <Text style={styles.reviews}>2.3k+ Reviews</Text>
        <Text style={styles.sold}>2.9k+ Sold</Text>
      </View>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabContainer}>
      {['About Item', 'Reviews'].map((tab) => (
        <TouchableOpacity
          key={tab}
          onPress={() => setActiveTab(tab)}
          style={[styles.tab, activeTab === tab && styles.activeTab]}>
          <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderDetails = () => (
    <View style={styles.detailsContainer}>
      <View style={styles.colorOptions}>
        {colors.map((color) => (
          <TouchableOpacity key={color} style={styles.colorOption}>
            <Text style={styles.colorText}>{color}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.sizeContainer}>
        <Text style={styles.sizeTitle}>Select Size</Text>
        <View style={styles.sizeOptions}>
          {sizes.map((size) => (
            <TouchableOpacity key={size} style={styles.sizeOption}>
              <Text style={styles.sizeText}>{size}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );

  const renderPriceSection = () => (
    <View style={styles.priceContainer}>
      <View style={styles.priceInfo}>
        <Text style={styles.totalPrice}>Total Price</Text>
        <Text style={styles.price}>$18.00</Text>
      </View>
      <View style={styles.quantityContainer}>
        <TouchableOpacity
          onPress={() => setQuantity(Math.max(1, quantity - 1))}
          style={styles.quantityButton}>
          <Text style={styles.quantityButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{quantity}</Text>
        <TouchableOpacity
          onPress={() => setQuantity(quantity + 1)}
          style={styles.quantityButton}>
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderBottomButtons = () => (
    <View style={styles.bottomButtons}>
      <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.addToCartButton}>
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('OrderPlaced')} style={styles.buyNowButton}>
        <Text style={styles.buyNowText}>Buy Now</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    
    <SafeAreaView style={styles.container}>
       <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={false} />
      {renderHeader()}
      <FlatList
        data={[1]}
        renderItem={() => (
          <>
            {renderImageGallery()}
            {renderProductInfo()}
            {renderDetails()}
            {renderPriceSection()}
            {renderBottomButtons()}
            {renderTabs()}
            {<CustomerReviews />}
            {<RecommendedProducts />}  
          </>
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default ProductDetails;

