// src/repositories/product.repo.js
import { db } from "@/lib/db";

export async function getProduct(id) {
  try {
    console.log('🔍 Repository: Getting product with ID:', id);
    
    const [rows] = await db.query(
      "SELECT * FROM products WHERE id = ?",
      [id]
    );
    
    console.log('✅ Repository: Query result:', rows);
    return rows[0] || null;
  } catch (error) {
    console.error('❌ Repository Error:', error);
    throw error;
  }
}

export async function getProducts() {
  try {
    const [rows] = await db.query("SELECT * FROM products");
    return rows || [];
  } catch (error) {
    console.error('❌ getProducts Error:', error);
    throw error;
  }
}

export async function createProduct(data) {
  try {
    const [result] = await db.query(
      "INSERT INTO products (name, price, description) VALUES (?, ?, ?)",
      [data.name, data.price, data.description || null]
    );
    
    const [newProduct] = await db.query(
      "SELECT * FROM products WHERE id = ?",
      [result.insertId]
    );
    
    return newProduct[0];
  } catch (error) {
    console.error('❌ createProduct Error:', error);
    throw error;
  }
}

export async function updateProduct(id, data) {
  try {
    const [result] = await db.query(
      "UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?",
      [data.name, data.price, data.description || null, id]
    );
    return result;
  } catch (error) {
    console.error('❌ updateProduct Error:', error);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    const [result] = await db.query(
      "DELETE FROM products WHERE id = ?",
      [id]
    );
    return result;
  } catch (error) {
    console.error('❌ deleteProduct Error:', error);
    throw error;
  }
}