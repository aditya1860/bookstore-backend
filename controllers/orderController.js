import Order from "../models/Order.js";

// ===================== PLACE ORDER (USER) =====================
export const placeOrder = async (req, res) => {
  try {
    const cartItems = req.body.items;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const formattedItems = cartItems.map((item) => ({
      book: item._id,
      quantity: item.quantity || 1
    }));

    const totalPrice = cartItems.reduce(
      (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
      0
    );

    const order = await Order.create({
      user: req.user._id,
      items: formattedItems,
      totalPrice,
      status: "Pending"
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Order placement failed" });
  }
};

// ===================== USER: MY ORDERS =====================
export const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.book", "title author price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// ===================== ADMIN: ALL ORDERS =====================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.book", "title price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// ===================== ADMIN: UPDATE ORDER STATUS =====================
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status || order.status;
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to update order status" });
  }
};
