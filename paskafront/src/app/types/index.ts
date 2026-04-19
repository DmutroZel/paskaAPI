export interface Paska {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface PaskaInput {
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface PaskaResponse {
  message: string;
  data: Paska;
}

export interface CartItem extends Paska {
  quantity: number;
}

export interface OrderPayload {
  customerName: string;
  phone: string;
  address: string;
  items: { paskaId: string; quantity: number }[];
  total: number;
}