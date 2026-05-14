export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export type CartLine = {
  productId: number;
  title: string;
  price: number;
  image: string;
  qty: number;
};

export type ShippingForm = {
  fullName: string;
  email: string;
  address1: string;
  city: string;
  postalCode: string;
};
