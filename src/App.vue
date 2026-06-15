<template>
  <div class="app">
    <header class="header">
      <h1>📋 TaskFlow</h1>
      <div class="nav">
        <router-link to="/">看板</router-link>
        <router-link to="/tasks">所有任务</router-link>
        <router-link to="/add">添加新任务</router-link>
      </div>
    </header>

    <main class="main">
      <router-view/>
    </main>

  </div>
</template>


<script setup>
  import {RouterLink,RouterView} from 'vue-router'
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: #f8fafc;
}

.header {
  background: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 10;
}

.header h1 {
  font-size: 1.8rem;
  font-weight: bold;
  color: #1e40af;
}

.nav a {
  margin-left: 1.5rem;
  text-decoration: none;
  color: #64748b;
  font-weight: 500;
}

.nav a.router-link-active {
  color: #3b82f6;
  font-weight: 600;
}

.main {
  padding: 2rem;
}
</style>
