import { Resend } from 'resend';
import { OrderFormData } from '@/lib/validations';

const resend = new Resend(process.env.RESEND_API_KEY);

function buildCartRows(cart: OrderFormData['cart']) {
  return cart
    .map(
      (item) => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #eee; color: #3E1F00;">${item.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; color: #3E1F00; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; color: #3E1F00; text-align: right;">₹${item.price}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; color: #3E1F00; text-align: right;">₹${item.price * item.quantity}</td>
      </tr>
    `
    )
    .join('');
}

function getOrderTotal(cart: OrderFormData['cart']) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function buildCartTable(cart: OrderFormData['cart']) {
  const total = getOrderTotal(cart);
  return `
    <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
      <thead>
        <tr style="background-color: #8B4513; color: #FFF8F0;">
          <th style="padding: 10px; text-align: left;">Item</th>
          <th style="padding: 10px; text-align: center;">Qty</th>
          <th style="padding: 10px; text-align: right;">Price</th>
          <th style="padding: 10px; text-align: right;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${buildCartRows(cart)}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3" style="padding: 12px 8px; text-align: right; font-weight: bold; color: #8B4513;">Total Amount:</td>
          <td style="padding: 12px 8px; text-align: right; font-weight: bold; color: #8B4513;">₹${total}</td>
        </tr>
      </tfoot>
    </table>
  `;
}

export const sendOrderConfirmation = async (
  email: string,
  orderData: OrderFormData
) => {
  try {
    const data = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: email,
      subject: 'Order Confirmation - Crumble & Co.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #8B4513; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: #FFF8F0; margin: 0;">Crumble & Co.</h1>
            <p style="color: #F4A460; margin: 5px 0 0;">Baked With Love, Served With Joy</p>
          </div>
          <div style="background-color: #FFF8F0; padding: 30px; border-radius: 0 0 8px 8px;">
            <h2 style="color: #8B4513; margin-top: 0;">Order Confirmation</h2>
            <p style="color: #3E1F00;">Thank you for your order! We've received it and will have it ready for pickup.</p>
            
            <div style="background-color: #FFFDF9; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F4A460;">
              <h3 style="color: #8B4513; margin-top: 0;">Customer Details</h3>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Name:</strong> ${orderData.fullName}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Email:</strong> ${orderData.email}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Phone:</strong> ${orderData.phone}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Pickup Date:</strong> ${orderData.pickupDate}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Pickup Time:</strong> ${orderData.pickupTime}</p>
              ${orderData.specialInstructions ? `<p style="color: #3E1F00; margin: 5px 0;"><strong>Special Instructions:</strong> ${orderData.specialInstructions}</p>` : ''}
            </div>

            <h3 style="color: #8B4513;">Order Summary</h3>
            ${buildCartTable(orderData.cart)}
            
            <p style="color: #3E1F00; margin: 20px 0;">If you have any questions, please don't hesitate to contact us.</p>
            <p style="color: #8B4513; font-weight: bold; margin-bottom: 0;">Warm regards,<br>The Crumble & Co. Team</p>
          </div>
        </div>
      `,
    });
    return data;
  } catch (error) {
    console.error('Error sending order confirmation:', error);
    throw error;
  }
};

export const sendOrderNotification = async (orderData: OrderFormData) => {
  try {
    const data = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: process.env.OWNER_EMAIL || '',
      subject: 'New Order Received - Crumble & Co.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #8B4513; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: #FFF8F0; margin: 0;">Crumble & Co.</h1>
            <p style="color: #F4A460; margin: 5px 0 0;">New Order Received</p>
          </div>
          <div style="background-color: #FFF8F0; padding: 30px; border-radius: 0 0 8px 8px;">
            <h2 style="color: #8B4513; margin-top: 0;">Order Details</h2>
            
            <div style="background-color: #FFFDF9; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F4A460;">
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Customer Name:</strong> ${orderData.fullName}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Email:</strong> ${orderData.email}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Phone:</strong> ${orderData.phone}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Pickup Date:</strong> ${orderData.pickupDate}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Pickup Time:</strong> ${orderData.pickupTime}</p>
              ${orderData.specialInstructions ? `<p style="color: #3E1F00; margin: 5px 0;"><strong>Special Instructions:</strong> ${orderData.specialInstructions}</p>` : ''}
            </div>

            <h3 style="color: #8B4513;">Cart Summary</h3>
            ${buildCartTable(orderData.cart)}
          </div>
        </div>
      `,
    });
    return data;
  } catch (error) {
    console.error('Error sending order notification:', error);
    throw error;
  }
};

export const sendContactNotification = async (contactData: {
  name: string;
  email: string;
  message: string;
}) => {
  try {
    const data = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: process.env.OWNER_EMAIL || '',
      subject: 'New Contact Message - Crumble & Co.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #8B4513; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: #FFF8F0; margin: 0;">Crumble & Co.</h1>
            <p style="color: #F4A460; margin: 5px 0 0;">New Contact Message</p>
          </div>
          <div style="background-color: #FFF8F0; padding: 30px; border-radius: 0 0 8px 8px;">
            <h2 style="color: #8B4513; margin-top: 0;">Message Details</h2>
            
            <div style="background-color: #FFFDF9; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F4A460;">
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Name:</strong> ${contactData.name}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Email:</strong> ${contactData.email}</p>
              <p style="color: #3E1F00; margin: 5px 0;"><strong>Message:</strong></p>
              <p style="color: #3E1F00; margin: 5px 0; padding: 10px; background-color: #FFFDF9; border-radius: 4px;">${contactData.message}</p>
            </div>
          </div>
        </div>
      `,
    });
    return data;
  } catch (error) {
    console.error('Error sending contact notification:', error);
    throw error;
  }
};
