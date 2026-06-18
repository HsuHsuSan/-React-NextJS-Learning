// src/services/product.service.js
import * as repo from "@/repositories/product.repo";

export const ProductService = {
  getAll: repo.getProducts,
  getOne: repo.getProduct,  // ← ဒီဟာရှိရမယ်
  create: async (data) => {
    try {
      const result = await repo.createProduct(data);
      return result;
    } catch (error) {
      console.error('❌ Service Error:', error);
      throw error;
    }
  },
  update: repo.updateProduct,
  remove: repo.deleteProduct,
};