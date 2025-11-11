import Notification from '../models/Notification.js';

export const createNotification = async (userId, type, title, message, data = {}) => {
  try {
    const notification = new Notification({
      user: userId,
      type,
      title,
      message,
      data
    });

    await notification.save();
    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
};

// Example usage in other controllers:
// When an order is placed:
// await createNotification(
//   userId, 
//   'order', 
//   'Order Confirmed', 
//   'Your order #12345 has been confirmed', 
//   { orderId: '12345' }
// );