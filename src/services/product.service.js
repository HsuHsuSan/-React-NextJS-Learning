// src/services/product.service.js
import * as repo from "@/repositories/product.repo";

export const ProductService = {
  getAll: async () => {
    try {
      console.log('🔍 Service: Getting products...');
      const products = await repo.getProducts();
      console.log('✅ Service: Returning', products?.length || 0, 'products');
      return products;
    } catch (error) {
      console.error('❌ Service Error:', error);
      throw error;
    }
  },
  getOne: repo.getProduct,
  create: repo.createProduct,
  update: repo.updateProduct,
  remove: repo.deleteProduct,
};