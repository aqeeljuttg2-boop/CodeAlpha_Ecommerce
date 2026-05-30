import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, Order, Category } from '../types';
import { INITIAL_CATEGORIES } from '../data/dummyData';
import API from '../services/api';

// Intercept axios requests to append authorization token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('codealpha_token');
  if (token && token !== 'mock-demo-token') {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface StoreContextType {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  currentUser: User | null;
  orders: Order[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: (shippingAddress: Order['shippingAddress']) => Promise<{ success: boolean; orderId?: string; error?: string }>;
  login: (email: string, passwordOrRole: string, role?: 'admin' | 'user') => Promise<{ success: boolean; error?: string }>;
  registerUser: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => Promise<boolean>;
  updateProduct: (product: Product) => Promise<boolean>;
  deleteProduct: (productId: string) => Promise<boolean>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('codealpha_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('codealpha_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [orders, setOrders] = useState<Order[]>([]);

  // Fetch products from backend on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get('/products');
        const loadedProducts = res.data.map((p: any) => ({
          id: p._id || p.id,
          name: p.name,
          description: p.description,
          price: p.price,
          image: p.image,
          category: p.category || 'electronics',
          rating: p.rating || 4.5,
          reviewsCount: p.reviewsCount || 1,
          stock: p.stock || 0,
          isFeatured: p.isFeatured || false,
        }));
        setProducts(loadedProducts);
      } catch (err) {
        console.error("Failed to load backend products:", err);
      }
    };
    fetchProducts();
  }, []);

  // Fetch orders from backend whenever currentUser changes
  useEffect(() => {
    if (currentUser) {
      const fetchOrders = async () => {
        try {
          const res = await API.get(`/orders/${currentUser.id}`);
          const loadedOrders = res.data.map((order: any) => ({
            id: order._id || order.id,
            date: order.date || new Date().toLocaleDateString(),
            items: order.products.map((item: any) => ({
              product: {
                id: item.productId,
                name: item.name,
                price: item.price,
                image: item.image,
                description: '',
                category: '',
                rating: 4.5,
                reviewsCount: 1,
                stock: 99
              },
              quantity: item.quantity
            })),
            total: order.totalPrice,
            status: order.status || 'Pending',
            shippingAddress: order.shippingAddress || {
              fullName: '',
              address: '',
              city: '',
              postalCode: '',
              phone: ''
            }
          }));
          setOrders(loadedOrders);
        } catch (err) {
          console.error("Failed to fetch user orders:", err);
        }
      };
      fetchOrders();
    } else {
      setOrders([]);
    }
  }, [currentUser]);

  // Sync cart and user to localStorage
  useEffect(() => {
    localStorage.setItem('codealpha_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('codealpha_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('codealpha_user');
      localStorage.removeItem('codealpha_token');
    }
  }, [currentUser]);

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [...prevCart, { product, quantity: Math.min(quantity, product.stock) }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(quantity, item.product.stock) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Checkout process
  const checkout = async (shippingAddress: Order['shippingAddress']) => {
    if (cart.length === 0) {
      return { success: false, error: 'Cart is empty' };
    }

    const orderTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    try {
      const res = await API.post('/orders', {
        userId: currentUser?.id || 'usr-default',
        products: cart.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.image
        })),
        totalPrice: orderTotal,
        shippingAddress
      });

      const orderId = res.data._id || res.data.id;
      const newOrder: Order = {
        id: orderId,
        date: res.data.date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        items: [...cart],
        total: orderTotal,
        status: 'Pending',
        shippingAddress,
      };

      // Update product stock levels locally
      setProducts((prevProducts) =>
        prevProducts.map((p) => {
          const cartItem = cart.find((item) => item.product.id === p.id);
          if (cartItem) {
            return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
          }
          return p;
        })
      );

      // Save order
      setOrders((prevOrders) => [newOrder, ...prevOrders]);
      clearCart();

      return { success: true, orderId };
    } catch (err: any) {
      console.error(err);
      const errorMsg = err.response?.data || 'Failed to complete order checkout';
      return { success: false, error: typeof errorMsg === 'string' ? errorMsg : 'Failed to complete order checkout' };
    }
  };

  // Authentication Flow
  const login = async (email: string, passwordOrRole: string) => {
    try {
      const res = await API.post('/auth/login', { email, password: passwordOrRole });
      const { token, user } = res.data;
      localStorage.setItem('codealpha_token', token);

      const mappedUser: User = {
        id: user._id || user.id,
        name: user.name,
        email: user.email,
        role: user.role
      };
      setCurrentUser(mappedUser);
      return { success: true, role: user.role };
    } catch (err: any) {
      console.error(err);
      const errorMsg = err.response?.data || 'Invalid email or password';
      return { success: false, error: typeof errorMsg === 'string' ? errorMsg : 'Authentication failed' };
    }
  };

  const registerUser = async (name: string, email: string, password: string) => {
    try {
      await API.post('/auth/register', { name, email, password });
      return await login(email, password);
    } catch (err: any) {
      console.error(err);
      const errorMsg = err.response?.data || 'Registration failed';
      return { success: false, error: typeof errorMsg === 'string' ? errorMsg : 'Registration failed' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Admin Product management
  const addProduct = async (newProductData: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => {
    try {
      const res = await API.post('/products', newProductData);
      const newProduct: Product = {
        ...res.data,
        id: res.data._id || res.data.id,
        rating: res.data.rating || 4.5,
        reviewsCount: res.data.reviewsCount || 1,
      };
      setProducts((prev) => [newProduct, ...prev]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const updateProduct = async (updatedProd: Product) => {
    try {
      const res = await API.put(`/products/${updatedProd.id}`, {
        name: updatedProd.name,
        description: updatedProd.description,
        price: updatedProd.price,
        image: updatedProd.image,
        stock: updatedProd.stock,
        category: updatedProd.category,
        isFeatured: updatedProd.isFeatured,
      });
      const returnedProduct: Product = {
        ...res.data,
        id: res.data._id || res.data.id,
      };
      setProducts((prev) => prev.map((p) => (p.id === updatedProd.id ? returnedProduct : p)));
      setCart((prev) =>
        prev.map((item) =>
          item.product.id === updatedProd.id ? { ...item, product: returnedProduct } : item
        )
      );
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const deleteProduct = async (productId: string) => {
    try {
      await API.delete(`/products/${productId}`);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories: INITIAL_CATEGORIES,
        cart,
        currentUser,
        orders,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        checkout,
        login,
        registerUser,
        logout,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
