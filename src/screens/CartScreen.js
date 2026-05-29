import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  StatusBar,
  Dimensions
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function CartScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  
  const [items, setItems] = useState([
    {
      id: '1',
      name: '90s Oversized Leather Jacket',
      price: 124.00,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
      size: 'Large',
      color: 'Cognac',
      quantity: 1
    },
    {
      id: '2',
      name: 'Classic Straight Leg Denim',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
      size: '32/30',
      color: 'Stone Wash',
      quantity: 1
    },
    {
      id: '3',
      name: 'Vintage Band Graphic Tee',
      price: 28.00, // Image says 56.00 for 2, so 28 each
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      size: 'Medium',
      color: 'Charcoal',
      quantity: 2
    }
  ]);

  const updateQuantity = (id, delta) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 12.50;
  const tax = subtotal * 0.04; // Roughly 4%
  const total = subtotal + shipping + tax;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Navbar */}
      <View style={[styles.navbar, { paddingTop: Math.max(insets.top, 16) }]}>
        <TouchableOpacity style={styles.navIconCircle}>
          <Feather name="menu" size={20} color="#18181B" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>TrifThrift</Text>
        <TouchableOpacity style={styles.navIconCircle}>
          <Feather name="shopping-bag" size={20} color="#18181B" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Your Bag</Text>
        <Text style={styles.itemCount}>{items.length} items selected for checkout</Text>

        {/* Cart Items */}
        {items.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                <TouchableOpacity onPress={() => removeItem(item.id)}>
                  <Feather name="x" size={18} color="#71717A" />
                </TouchableOpacity>
              </View>
              <Text style={styles.itemMeta}>Size: {item.size} • {item.color}</Text>
              
              <View style={styles.itemFooter}>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity 
                    style={styles.qtyBtn} 
                    onPress={() => updateQuantity(item.id, -1)}
                  >
                    <Feather name="minus" size={12} color="#18181B" />
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>{item.quantity}</Text>
                  <TouchableOpacity 
                    style={styles.qtyBtn} 
                    onPress={() => updateQuantity(item.id, 1)}
                  >
                    <Feather name="plus" size={12} color="#18181B" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* Order Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping (Estimated)</Text>
            <Text style={styles.summaryValue}>${shipping.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Sales Tax</Text>
            <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Cost</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Eco Badge */}
        <View style={styles.ecoBadge}>
          <MaterialCommunityIcons name="leaf" size={24} color="#15803D" />
          <Text style={styles.ecoText}>
            This purchase saves approximately 14.5kg of CO2 emissions compared to buying new!
          </Text>
        </View>

        {/* Checkout Button */}
        <TouchableOpacity style={styles.checkoutBtn} activeOpacity={0.9}>
          <Text style={styles.checkoutBtnText}>Continue to Payment</Text>
        </TouchableOpacity>

        <View style={{ height: 120 }} />
      </ScrollView>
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
  navTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#18181B',
    letterSpacing: -0.5,
  },
  scrollContent: {
    padding: 24,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#18181B',
    marginBottom: 4,
  },
  itemCount: {
    fontSize: 14,
    color: '#71717A',
    fontWeight: '500',
    marginBottom: 24,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F4F4F5',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: 16,
    backgroundColor: '#F4F4F5',
  },
  itemInfo: {
    flex: 1,
    paddingLeft: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  itemName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#18181B',
    paddingRight: 8,
  },
  itemMeta: {
    fontSize: 12,
    color: '#71717A',
    marginBottom: 12,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F4F5',
    borderRadius: 10,
    padding: 4,
  },
  qtyBtn: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#18181B',
    paddingHorizontal: 10,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0D9488',
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#F4F4F5',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#18181B',
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#71717A',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 14,
    color: '#18181B',
    fontWeight: '700',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#F4F4F5',
    marginVertical: 16,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderRadius: 1,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18181B',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0D9488',
  },
  ecoBadge: {
    flexDirection: 'row',
    backgroundColor: '#DCFCE7',
    padding: 16,
    borderRadius: 16,
    marginTop: 24,
    alignItems: 'center',
  },
  ecoText: {
    flex: 1,
    fontSize: 13,
    color: '#15803D',
    fontWeight: '600',
    marginLeft: 12,
    lineHeight: 18,
  },
  checkoutBtn: {
    marginTop: 32,
    backgroundColor: '#18181B',
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    // Simulating the gradient feel with a shadow
    shadowColor: '#0D9488',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  checkoutBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
