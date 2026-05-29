import React, { useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = height * 0.5;

export default function DetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { product } = route.params;
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, IMAGE_HEIGHT - 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.2, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Animated sticky header */}
      <Animated.View style={[styles.stickyHeader, { opacity: headerOpacity, paddingTop: Math.max(insets.top, 16) }]}>
        <Text style={styles.stickyHeaderTitle} numberOfLines={1}>
          {product.name}
        </Text>
      </Animated.View>

      {/* Header Buttons (Floating) */}
      <View style={[styles.headerButtons, { top: Math.max(insets.top, 16) }]}>
        <TouchableOpacity
          style={styles.circleButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Feather name="arrow-left" size={20} color="#18181B" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.circleButton} activeOpacity={0.8}>
          <Feather name="share-2" size={20} color="#18181B" />
        </TouchableOpacity>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
      >
        {/* Product Image */}
        <Animated.View style={[styles.imageContainer, { transform: [{ scale: imageScale }] }]}>
          <Image source={{ uri: product.image }} style={styles.productImage} />
        </Animated.View>

        {/* Content Body */}
        <View style={styles.contentBody}>
          <View style={styles.headerInfo}>
            <View style={{ flex: 1 }}>
              <Text style={styles.productCategory}>{product.category}</Text>
              <Text style={styles.productName}>{product.name}</Text>
            </View>
            <TouchableOpacity style={styles.wishlistCircle}>
              <Ionicons name="heart-outline" size={24} color="#18181B" />
            </TouchableOpacity>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.productPrice}>{product.price}</Text>
            <View style={styles.conditionBadge}>
              <Text style={styles.conditionText}>{product.condition}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Details Grid */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailCard}>
              <Text style={styles.detailLabel}>Size</Text>
              <Text style={styles.detailValue}>{product.size}</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailLabel}>Condition</Text>
              <Text style={styles.detailValue}>{product.condition}</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailLabel}>Gender</Text>
              <Text style={styles.detailValue}>Unisex</Text>
            </View>
          </View>

          {/* Description Section */}
          <Text style={styles.sectionTitle}>Product Description</Text>
          <Text style={styles.descriptionText}>{product.description}</Text>

          {/* Seller Note */}
          <View style={styles.sellerNote}>
            <Feather name="info" size={18} color="#18181B" />
            <Text style={styles.sellerNoteText}>
              Setiap produk vintage mungkin memiliki tanda penggunaan minor yang menambah karakter uniknya.
            </Text>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Fixed Bottom Bar */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <TouchableOpacity style={styles.chatButton}>
          <Ionicons name="chatbubble-outline" size={24} color="#18181B" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyButton} activeOpacity={0.9}>
          <Text style={styles.buyButtonText}>Add to Cart — {product.price}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: '#FFFFFF',
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 80,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F4F5',
  },
  stickyHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18181B',
  },
  headerButtons: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 20,
  },
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  imageContainer: {
    width: width,
    height: IMAGE_HEIGHT,
    backgroundColor: '#F4F4F5',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  contentBody: {
    padding: 24,
    marginTop: -30,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  headerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productCategory: {
    fontSize: 13,
    fontWeight: '600',
    color: '#71717A',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  productName: {
    fontSize: 26,
    fontWeight: '900',
    color: '#18181B',
    lineHeight: 32,
  },
  wishlistCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FAFAFA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  productPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: '#18181B',
    marginRight: 12,
  },
  conditionBadge: {
    backgroundColor: '#18181B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  conditionText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  divider: {
    height: 1,
    backgroundColor: '#F4F4F5',
    marginBottom: 24,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  detailCard: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    padding: 16,
    borderRadius: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  detailLabel: {
    fontSize: 11,
    color: '#71717A',
    marginBottom: 6,
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#18181B',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#18181B',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#4B5563',
    marginBottom: 24,
  },
  sellerNote: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  sellerNoteText: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F4F4F5',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  chatButton: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#FAFAFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  buyButton: {
    flex: 1,
    backgroundColor: '#18181B',
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
