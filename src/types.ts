export interface ReceiptItem {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

export interface Receipt {
  items: ReceiptItem[];
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
}

export interface UserSelection {
  userId: string;
  userName: string;
  selectedItems: string[]; // item IDs
  owedAmount: number;
}
