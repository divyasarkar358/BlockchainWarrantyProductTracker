export interface ProductDetails {
  productId: string;
  productName: string;
  purchaseDate: string;
  warrantyPeriod: number;
  seller: string;
  owner: string;
  txHash?: string;
  registeredAt: string;
}

const STORAGE_KEY = 'warranty_products';

/**
 * Save product details to localStorage
 */
export function saveProductToStorage(product: ProductDetails): void {
  try {
    const products = getProductsFromStorage();
    const existingIndex = products.findIndex(p => p.productId === product.productId);
    
    if (existingIndex >= 0) {
      products[existingIndex] = product;
    } else {
      products.push(product);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Failed to save product to localStorage:', error);
  }
}

/**
 * Get all products from localStorage
 */
export function getProductsFromStorage(): ProductDetails[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get products from localStorage:', error);
    return [];
  }
}

/**
 * Get a single product by ID from localStorage
 */
export function getProductById(productId: string): ProductDetails | null {
  try {
    const products = getProductsFromStorage();
    return products.find(p => p.productId === productId) || null;
  } catch (error) {
    console.error('Failed to get product from localStorage:', error);
    return null;
  }
}

/**
 * Update product owner in localStorage
 */
export function updateProductOwner(productId: string, newOwner: string, txHash?: string): void {
  try {
    const products = getProductsFromStorage();
    const product = products.find(p => p.productId === productId);
    
    if (product) {
      product.owner = newOwner;
      if (txHash) {
        product.txHash = txHash;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }
  } catch (error) {
    console.error('Failed to update product owner in localStorage:', error);
  }
}

/**
 * Clear all products from localStorage
 */
export function clearStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
}
