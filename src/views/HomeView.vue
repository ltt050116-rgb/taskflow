<template>
  <div class="dashboard">
    <div class="header">
      <h1>📊 任务看板</h1>
      <button @click="goToAddTask" class="add-btn">+ 新建任务</button>
    </div>

    <div class="kanban">
      <!-- 待办 -->
      <div class="column">
        <div class="column-header todo">
          待办 <span>({{ todoTasks.length }})</span>
        </div>
        <TaskCard 
          v-for="task in todoTasks" 
          :key="task.id"
          :task="task"
          @delete="deleteTask"
          @status-change="updateStatus"
        />
      </div>

      <!-- 进行中 -->
      <div class="column">
        <div class="column-header in-progress">
          进行中 <span>({{ inProgressTasks.length }})</span>
        </div>
        <TaskCard 
          v-for="task in inProgressTasks" 
          :key="task.id"
          :task="task"
          @delete="deleteTask"
          @status-change="updateStatus"
        />
      </div>

      <!-- 已完成 -->
      <div class="column">
        <div class="column-header done">
          已完成 <span>({{ doneTasks.length }})</span>
        </div>
        <TaskCard 
          v-for="task in doneTasks" 
          :key="task.id"
          :task="task"
          @delete="deleteTask"
          @status-change="updateStatus"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
import TaskCard from '../components/TaskCard.vue'

const router = useRouter()
const taskStore = useTaskStore()

const { todoTasks, inProgressTasks, doneTasks } = taskStore

const goToAddTask = () => {
  router.push('/add')
}

const deleteTask = (id) => {
  taskStore.deleteTask(id)
}

const updateStatus = (id, newStatus) => {
  taskStore.updateTaskStatus(id, newStatus)
}
</script>

<style scoped>
.dashboard {
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.add-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
}

.kanban {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
}

.column {
  background: #f8fafc;
  border-radius: 12px;
  padding: 1rem;
  min-height: 600px;
}

.column-header {
  padding: 12px 16px;
  margin-bottom: 1rem;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.1rem;
}

.todo { background: #fef3c7; color: #92400e; }
.in-progress { background: #dbeafe; color: #1e40af; }
.done { background: #d1fae5; color: #166534; }
</style>