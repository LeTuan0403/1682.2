<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

// API backend
const backendAPI = "http://localhost:4000/api/products"

// State lưu danh sách sản phẩm
const products = ref([])

// Hàm lấy dữ liệu sản phẩm
const fetchProducts = async () => {
  try {
    const response = await axios.get(backendAPI)
    products.value = response.data
  } catch (err) {
    console.error("Error loading product list:", err)
  }
}

// Hàm xóa sản phẩm
const deleteProduct = async (id) => {
  const confirmed = confirm("Are you sure to delete this product?")
  if (confirmed) {
    try {
      await axios.delete(`${backendAPI}/delete/${id}`)
      fetchProducts() // load lại danh sách
    } catch (err) {
      console.error("Error deleting product:", err)
    }
  }
}

// Gọi khi component mount
onMounted(() => {
  fetchProducts()
})
</script>

<template>
  <div class="container">
    <table>
      <thead>
        <tr><th colspan="5"><h3>Product List</h3></th></tr>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Image</th>
          <th>Menu</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in products" :key="product._id">
          <td>{{ product.name }}</td>
          <td>${{ product.price }}</td>
          <td>
            <img :src="product.image" width="100" height="100" />
          </td>
          <td>
            <button @click="deleteProduct(product._id)" class="btn orange">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

