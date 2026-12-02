
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  dealerPrice?: number;
  category: string;
  stock: number;
  image: string;
  active: boolean;
};
