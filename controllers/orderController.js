const Order = require("../models/Order");

// PLACE ORDER
const placeOrder = async (req, res) => {
  try {
    // Frontend se cart aa raha hai (array of books)
    const cartItems = req.body.items;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Convert cart → schema format
    const formattedItems = cartItems.map((item) => ({
      book: item._id,     // Book ObjectId
      quantity: 1,        // default quantity
    }));

    // Calculate total price (basic)
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + (item.price || 0),
      0
    );

    const order = await Order.create({
      user: req.user._id,
      items: formattedItems,
      totalPrice,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Order placement failed" });
  }
};

// GET LOGGED-IN USER ORDERS
const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.book", "title author price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

module.exports = { placeOrder, myOrders };
