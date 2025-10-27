export type ReviewType = {
  id: number;
  rating: number;
  title: string;
  text: string;
  author: string;
  avatar: string;
}


export type ProductType = {
  id: number;
  title: string;
  image: string;
  desc: string;
  price: number;
  unit?: string;
  description?: string[];
  specifications?: Specifications;
  reviews?: ReviewType[];
}

export type Specifications = {
  origin: string;
  scovilleUnits: string;
  flavorProfile: string;
  uses: string;
  warning: string;
}

export type Review = {
  id: number;
  rating: number;
  title: string;
  text: string;
  author: string;
  avatar: string;
}

export type BasketProduct = {
  totalPrice: number,
  amount: number,
} & ProductType;


