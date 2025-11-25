// Order Service for Supabase
import supabase, { isSupabaseConfigured } from './supabase';

const ORDERS_TABLE = 'orders';
const ORDER_ITEMS_TABLE = 'order_items';

// Transform order data to database format
const toDbOrder = (order = {}) => {
  return {
    stripe_session_id: order.stripeSessionId,
    stripe_payment_intent_id: order.stripePaymentIntentId,
    customer_email: order.customerEmail,
    customer_name: order.customerName,
    customer_phone: order.customerPhone,
    shipping_address: order.shippingAddress,
    billing_address: order.billingAddress,
    subtotal: order.subtotal,
    shipping_cost: order.shippingCost,
    tax: order.tax,
    total: order.total,
    currency: order.currency || 'AUD',
    status: order.status || 'pending', // pending, paid, shipped, delivered, cancelled
    payment_status: order.paymentStatus || 'pending', // pending, paid, failed, refunded
    shipping_status: order.shippingStatus || 'pending', // pending, processing, shipped, delivered
    notes: order.notes,
    metadata: order.metadata ? JSON.stringify(order.metadata) : null,
  };
};

// Transform database order to app format
const fromDbOrder = (order = {}) => {
  return {
    id: order.id,
    stripeSessionId: order.stripe_session_id,
    stripePaymentIntentId: order.stripe_payment_intent_id,
    customerEmail: order.customer_email,
    customerName: order.customer_name,
    customerPhone: order.customer_phone,
    shippingAddress: order.shipping_address,
    billingAddress: order.billing_address,
    subtotal: order.subtotal,
    shippingCost: order.shipping_cost,
    tax: order.tax,
    total: order.total,
    currency: order.currency,
    status: order.status,
    paymentStatus: order.payment_status,
    shippingStatus: order.shipping_status,
    notes: order.notes,
    metadata: order.metadata ? JSON.parse(order.metadata) : null,
    createdAt: order.created_at,
    updatedAt: order.updated_at,
  };
};

// Transform order item to database format
const toDbOrderItem = (item = {}, orderId) => {
  return {
    order_id: orderId,
    product_id: item.id,
    product_title: item.title,
    product_image: item.image,
    size: item.size,
    quantity: item.quantity,
    unit_price: item.unitPrice,
    total_price: item.unitPrice * item.quantity,
    discount: item.discount,
  };
};

/**
 * Create a new order in Supabase
 * @param {Object} orderData - Order data
 * @param {Array} items - Order items
 * @returns {Promise<Object>} Created order
 */
export const createOrder = async (orderData, items = []) => {
  try {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured');
    }

    // Create the order
    const orderPayload = toDbOrder(orderData);
    const { data: order, error: orderError } = await supabase
      .from(ORDERS_TABLE)
      .insert(orderPayload)
      .select()
      .single();

    if (orderError) throw orderError;

    // Create order items if provided
    if (items.length > 0 && order) {
      const orderItems = items.map((item) => toDbOrderItem(item, order.id));
      const { error: itemsError } = await supabase
        .from(ORDER_ITEMS_TABLE)
        .insert(orderItems);

      if (itemsError) throw itemsError;
    }

    return fromDbOrder(order);
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

/**
 * Get order by ID
 * @param {string|number} orderId - Order ID
 * @returns {Promise<Object>} Order with items
 */
export const getOrderById = async (orderId) => {
  try {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured');
    }

    // Get order
    const { data: order, error: orderError } = await supabase
      .from(ORDERS_TABLE)
      .eq('id', orderId)
      .single();

    if (orderError) throw orderError;

    // Get order items
    const { data: items, error: itemsError } = await supabase
      .from(ORDER_ITEMS_TABLE)
      .eq('order_id', orderId)
      .select('*');

    if (itemsError) throw itemsError;

    return {
      ...fromDbOrder(order),
      items: items || [],
    };
  } catch (error) {
    console.error('Error getting order:', error);
    throw error;
  }
};

/**
 * Get order by Stripe session ID
 * @param {string} sessionId - Stripe Checkout Session ID
 * @returns {Promise<Object>} Order with items
 */
export const getOrderBySessionId = async (sessionId) => {
  try {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured');
    }

    // Get order
    const { data: order, error: orderError } = await supabase
      .from(ORDERS_TABLE)
      .eq('stripe_session_id', sessionId)
      .single();

    if (orderError) throw orderError;

    // Get order items
    const { data: items, error: itemsError } = await supabase
      .from(ORDER_ITEMS_TABLE)
      .eq('order_id', order.id)
      .select('*');

    if (itemsError) throw itemsError;

    return {
      ...fromDbOrder(order),
      items: items || [],
    };
  } catch (error) {
    console.error('Error getting order by session ID:', error);
    throw error;
  }
};

/**
 * Update order status
 * @param {string|number} orderId - Order ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<Object>} Updated order
 */
export const updateOrder = async (orderId, updates) => {
  try {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured');
    }

    const payload = toDbOrder(updates);
    // Remove undefined values
    const cleanPayload = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined)
    );

    const { data, error } = await supabase
      .from(ORDERS_TABLE)
      .update(cleanPayload)
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return fromDbOrder(data);
  } catch (error) {
    console.error('Error updating order:', error);
    throw error;
  }
};

/**
 * Get all orders (for admin)
 * @param {Object} filters - Optional filters
 * @returns {Promise<Array>} List of orders
 */
export const getAllOrders = async (filters = {}) => {
  try {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured');
    }

    let query = supabase.from(ORDERS_TABLE).select('*');

    if (filters.status) {
      query = query.eq('status', filters.status);
    }

    if (filters.paymentStatus) {
      query = query.eq('payment_status', filters.paymentStatus);
    }

    if (filters.customerEmail) {
      query = query.eq('customer_email', filters.customerEmail);
    }

    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) throw error;

    return (data || []).map(fromDbOrder);
  } catch (error) {
    console.error('Error getting orders:', error);
    throw error;
  }
};

