import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  TextInput,
  FlatList,
  Platform,
  ImageBackground,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import products from '../data/products';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: '1', name: 'T-shirts', icon: 'shirt-outline' },
    { id: '2', name: 'Jackets', icon: 'layers-outline' },
    { id: '3', name: 'Pants', icon: 'accessibility-outline' },
    { id: '4', name: 'Sweatshirts', icon: 'snow-outline' },
    { id: '5', name: 'Accessories', icon: 'watch-outline' },
  ];

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Feather name="search" size={20} color="#A1A1AA" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search vintage items..."
            placeholderTextColor="#A1A1AA"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Feather name="sliders" size={18} color="#18181B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Banner */}
      <View style={styles.heroWrapper}>
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80' }}
          style={styles.heroBanner}
          imageStyle={{ borderRadius: 24 }}
        >
          <View style={styles.heroOverlay}>
            <View style={styles.heroContent}>
              <Text style={styles.heroTag}>LIMITED DROP</Text>
              <Text style={styles.heroTitle}>90's Street{"\n"}Style</Text>
              <TouchableOpacity style={styles.heroButton}>
                <Text style={styles.heroButtonText}>Shop Now</Text>
                <Feather name="arrow-right" size={16} color="#18181B" />
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* Categories */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryContainer}
      >
        {categories.map((cat) => (
          <TouchableOpacity key={cat.id} style={styles.categoryItem}>
            <View style={styles.categoryIconBox}>
              <Ionicons name={cat.icon} size={24} color="#18181B" />
            </View>
            <Text style={styles.categoryText}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Discover Section Title */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Discover More</Text>
        <View style={styles.badgeCount}>
          <Text style={styles.badgeText}>{products.length} Items</Text>
        </View>
      </View>
    </View>
  );

  const renderProduct = ({ item, index }) => (
    <TouchableOpacity
      style={[
        styles.productCard,
        { marginLeft: index % 2 === 0 ? 20 : 8, marginRight: index % 2 === 0 ? 8 : 20 }
      ]}
      onPress={() => navigation.navigate('Detail', { product: item })}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        {item.badge && (
          <View style={styles.productBadge}>
            <Text style={styles.productBadgeText}>{item.badge}</Text>
          </View>
        )}
        <TouchableOpacity style={styles.wishlistButton}>
          <Ionicons name="heart-outline" size={18} color="#18181B" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.productDetails}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>{item.price}</Text>
          <TouchableOpacity style={styles.addButton}>
            <Feather name="plus" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Navbar */}
      <View style={[styles.navbar, { paddingTop: Math.max(insets.top, 16) }]}>
        <TouchableOpacity style={styles.navIconCircle}>
          <Feather name="menu" size={20} color="#18181B" />
        </TouchableOpacity>
        <View style={styles.logoContainer}>
          <Text style={styles.logoMain}>Trif</Text>
          <Text style={styles.logoSub}>Thrift</Text>
        </View>
        <TouchableOpacity style={styles.navIconCircle}>
          <Feather name="shopping-bag" size={20} color="#18181B" />
          <View style={styles.cartBadge} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#FAFAFA',
  },
  navIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoMain: {
    fontSize: 22,
    fontWeight: '900',
    color: '#18181B',
    letterSpacing: -0.5,
  },
  logoSub: {
    fontSize: 22,
    fontWeight: '300',
    color: '#18181B',
    letterSpacing: -0.5,
  },
  cartBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 100,
  },
  headerContainer: {
    paddingBottom: 16,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 54,
    borderWidth: 1,
    borderColor: '#F4F4F5',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: '#18181B',
  },
  filterButton: {
    padding: 8,
    backgroundColor: '#F4F4F5',
    borderRadius: 10,
  },
  heroWrapper: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  heroBanner: {
    width: '100%',
    height: 200,
    overflow: 'hidden',
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 24,
    justifyContent: 'center',
  },
  heroTag: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 36,
    marginBottom: 20,
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
  },
  heroButtonText: {
    color: '#18181B',
    fontSize: 14,
    fontWeight: '700',
    marginRight: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#18181B',
  },
  seeAllText: {
    fontSize: 13,
    color: '#71717A',
    fontWeight: '600',
  },
  badgeCount: {
    backgroundColor: '#18181B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  categoryContainer: {
    paddingLeft: 20,
    paddingRight: 10,
    marginBottom: 32,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  categoryIconBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  productCard: {
    width: COLUMN_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#F4F4F5',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.04,
        shadowRadius: 16,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  imageContainer: {
    width: '100%',
    height: COLUMN_WIDTH * 1.1,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F4F4F5',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  productBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  productBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#18181B',
    textTransform: 'uppercase',
  },
  wishlistButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productDetails: {
    marginTop: 12,
    paddingHorizontal: 4,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#18181B',
    marginBottom: 2,
  },
  productCategory: {
    fontSize: 11,
    color: '#71717A',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#18181B',
  },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#18181B',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
