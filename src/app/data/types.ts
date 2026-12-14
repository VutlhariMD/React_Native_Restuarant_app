
export interface AddonOption {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  description: string;
  base_price: number;
  image_url: string;
  customization_config: {
    sides?: {
      maxSelect: number;
      includedInPrice: boolean;
      options: string[];
    };
    drinks?: AddonOption[];
    extras?: AddonOption[];
    removableIngredients?: string[];
  };
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  selectedSides: string[];
  selectedDrink: AddonOption | null;
  selectedExtras: AddonOption[];
  removedIngredients: string[];
  unitTotal: number;
}
