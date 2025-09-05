import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getCoffee } from '@/actions/getCoffee';

type Coffee = {
  id: string;
  name: string;
  description: string | null;
  price: number | string; // Prisma Decimal can be converted to number
  createdAt: Date;
};

export default async function Home() {
  const coffeeData = await getCoffee();

  return (
    <>
      <div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-10 mt-20">
          {coffeeData.map((coffee: Coffee) => (
            <Card
              key={coffee.id}
              className="bg-gradient-to-tr from-transparent via-amber-500/10 to-transparent relative"
            >
              <Plus
                className="absolute -top-4 -left-4 text-neutral-500"
                strokeWidth={0.5}
                size={32}
              />
              <Plus
                className="absolute -bottom-4 -right-4 text-neutral-500"
                strokeWidth={0.5}
                size={32}
              />

              <CardHeader>
                <Image
                  className="rounded-xl w-full"
                  src={
                    coffee.name.toLowerCase() === 'cappuccino'
                      ? '/cappuccino.webp'
                      : '/espresso.jpg'
                  }
                  alt={coffee.name}
                  width={800}
                  height={800}
                />
              </CardHeader>
              <CardContent>
                <h2 className="text-2xl font-bold mb-2">{coffee.name}</h2>
                <p className="text-muted-foreground">{coffee.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <p className="text-3xl font-bold">
                  ${Math.floor(Number(coffee.price))}
                  <span className="text-xl font-light">
                    .{(Number(coffee.price) % 1).toFixed(2).slice(2)}
                  </span>
                </p>
                <Link href={`/checkout?products=${coffee.id}`} prefetch={true}>
                  <Button className="p-6 rounded-xl tracking-tight text-xl cursor-pointer">
                    Buy Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
