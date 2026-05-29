import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  StatusBar
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import products from '../data/products';

export default function WishlistScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  // Displaying a subset of products as "wishlist" items
  const wishlistItems = products.slice(1, 4);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Navbar Style Header */}
      <View style={[styles.navbar, { paddingTop: Math.max(insets.top, 16) }]}>
        <TouchableOpacity style={styles.navIconCircle}>
          <Feather name="menu" size={20} color="#18181B" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Wishlist</Text>
        <TouchableOpacity style={styles.navIconCircle}>
          <Feather name="search" size={20} color="#18181B" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{wishlistItems.length}</Text>
            <Text style={styles.statName}>Items Saved</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statName}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statName}>Coupons</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Saved</Text>
          <TouchableOpacity>
            <Text style={styles.editBtn}>Edit List</Text>
          </TouchableOpacity>
        </View>

        {wishlistItems.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.itemCard}
            onPress={() => navigation.navigate('Detail', { product: item })}
            activeOpacity={0.9}
          >
            <Image source={{ uri: item.image }} style={styles.itemThumb} />
            <View style={styles.itemDetails}>
              <View>
                <Text style={styles.itemCategory}>{item.category}</Text>
                <Text style={styles.itemTitle} numberOfLines={2}>{item.name}</Text>
              </View>
              <View style={styles.itemFooter}>
                <Text style={styles.itemPrice}>{item.price}</Text>
                <TouchableOpacity style={styles.cartBtn}>
                  <Feather name="shopping-bag" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity style={styles.heartCircle}>
              <Ionicons name="heart" size={18} color="#EF4444" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        <View style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <Text style={styles.promoTitle}>Exclusive Drop Alert</Text>
            <Text style={styles.promoDesc}>Get notified 15 minutes before new vintage items drop.</Text>
            <TouchableOpacity style={styles.promoBtn}>
              <Text style={styles.promoBtnText}>Enable Alerts</Text>
            </TouchableOpacity>
          </View>
          <MaterialCommunityIcons name="bell-ring-outline" size={48} color="rgba(255,255,255,0.2)" style={styles.promoIcon} />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

// Styled Components / Styles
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
  navTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#18181B',
    letterSpacing: -0.5,
  },
  scrollContent: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 20,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4F4F5',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '900',
    color: '#18181B',
    marginBottom: 4,
  },
  statName: {
    fontSize: 10,
    color: '#71717A',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#18181B',
  },
  editBtn: {
    fontSize: 13,
    color: '#71717A',
    fontWeight: '600',
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F4F4F5',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  itemThumb: {
    width: 100,
    height: 100,
    borderRadius: 16,
  },
  itemDetails: {
    flex: 1,
    paddingLeft: 16,
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  itemCategory: {
    fontSize: 10,
    color: '#A1A1AA',
    textTransform: 'uppercase',
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18181B',
    lineHeight: 22,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '900',
    color: '#18181B',
  },
  cartBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#18181B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartCircle: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FAFAFA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  promoBanner: {
    marginTop: 16,
    backgroundColor: '#18181B',
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  promoContent: {
    flex: 1,
    zIndex: 1,
  },
  promoTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  promoDesc: {
    color: '#A1A1AA',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 16,
  },
  promoBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  promoBtnText: {
    color: '#18181B',
    fontSize: 13,
    fontWeight: '800',
  },
  promoIcon: {
    position: 'absolute',
    right: -10,
    bottom: -10,
  },
});
