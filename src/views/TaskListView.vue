<template>
  <div class="task-list-page">
    <div class="page-header">
      <h1>📋 所有任务</h1>
      
      <div class="controls">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="搜索任务标题..."
          class="search-input"
        >
        
        <select v-model="filterStatus" class="filter-select">
          <option value="all">全部任务</option>
          <option value="todo">待办</option>
          <option value="in-progress">进行中</option>
          <option value="done">已完成</option>
        </select>
      </div>
    </div>

    <div v-if="filteredTasks.length === 0" class="empty-state">
      <p>没有找到匹配的任务</p>
    </div>

    <div class="task-list">
      <TaskCard 
        v-for="task in filteredTasks" 
        :key="task.id"
        :task="task"
        @delete="deleteTask"
        @status-change="updateStatus"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import TaskCard from '../components/TaskCard.vue'

const taskStore = useTaskStore()
const searchQuery = ref('')
const filterStatus = ref('all')

const filteredTasks = computed(() => {
  let result = taskStore.tasks

  // 搜索过滤
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(task => 
      task.title.toLowerCase().includes(q) || 
      task.description.toLowerCase().includes(q)
    )
  }

  // 状态过滤
  if (filterStatus.value !== 'all') {
    result = result.filter(task => task.status === filterStatus.value)
  }

  return result
})

const deleteTask = (id) => {
  taskStore.deleteTask(id)
}

const updateStatus = (id, newStatus) => {
  taskStore.updateTaskStatus(id, newStatus)
}
</script>

<style scoped>
.task-list-page {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.controls {
  display: flex;
  gap: 12px;
}

.search-input {
  padding: 12px 16px;
  width: 280px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
}

.filter-select {
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
  font-size: 1.1rem;
}
</style>