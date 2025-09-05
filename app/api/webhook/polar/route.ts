import { Webhooks } from '@polar-sh/nextjs';
import { db } from '@/lib/prisma';

export const POST = Webhooks({
  webhookSecret: process.env.POLAR_WEBHOOK_SECRET!,
  onOrderPaid: async (payload) => {
    
    try {
      const orderData = payload.data as Record<string, unknown>;
      
      const polarId = orderData.id as string;
      const customerEmail = (orderData.customer as Record<string, unknown>).email as string;
      const productName = (orderData.product as Record<string, unknown>).name as string;
      const productDescription = (orderData.product as Record<string, unknown>).description as string;
      const priceAmount = orderData.subtotalAmount as number;

      // Find user by email
      const user = await db.user.findUnique({
        where: {
          email: customerEmail,
        },
      });

      if (!user) {
        console.error('User not found with email:', customerEmail);
        return;
      }

      // Find or create coffee product
      let coffee = await db.coffee.findFirst({
        where: {
          name: productName,
        },
      });

      if (!coffee) {
        coffee = await db.coffee.create({
          data: {
            name: productName,
            description: productDescription,
            price: priceAmount / 100, // Convert from cents to dollars
          },
        });
      }

      // Create payment record
      const payment = await db.payment.create({
        data: {
          polarId: polarId,
          userId: user.id,
          coffeeId: coffee.id,
        },
      });

      console.log('Payment created successfully:', payment);
    } catch (error) {
      console.error('Error processing order.paid webhook:', error);
    }
  },
});
