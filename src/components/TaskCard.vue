<template>
  <div class="task-card">
    <div class="task-priority" :class="task.priority"></div>
    
    <h3>{{ task.title }}</h3>
    <p v-if="task.description" class="description">{{ task.description }}</p>
    
    <div class="task-footer">
      <select 
        :value="task.status" 
        @change="changeStatus($event)"
        class="status-select"
      >
        <option value="todo">待办</option>
        <option value="in-progress">进行中</option>
        <option value="done">已完成</option>
      </select>
      
      <button @click="emitDelete" class="delete-btn">删除</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  task: Object
})

const emit = defineEmits(['delete', 'status-change'])

const changeStatus = (e) => {
  emit('status-change', props.task.id, e.target.value)
}

const emitDelete = () => {
  if (confirm('确定删除这个任务吗？')) {
    emit('delete', props.task.id)
  }
}
</script>

<style scoped>
.task-card {
  background: white;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  position: relative;
}

.task-priority {
  position: absolute;
  left: 0;
  top: 0;
  width: 6px;
  height: 100%;
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
}

.task-priority.low { background: #94a3b8; }
.task-priority.medium { background: #f59e0b; }
.task-priority.high { background: #ef4444; }

.description {
  color: #64748b;
  font-size: 0.95rem;
  margin: 8px 0;
}

.task-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
}

.status-select {
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.delete-btn {
  color: #ef4444;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
}
</style>