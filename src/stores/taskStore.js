import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTaskStore = defineStore('task', () => {
  // 状态
  const tasks = ref([])

  // 从 localStorage 加载数据
  const loadTasks = () => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      tasks.value = JSON.parse(savedTasks)
    }
  }

  // 保存到 localStorage
  const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  }

  // 添加任务
  const addTask = (task) => {
    tasks.value.unshift({
      id: Date.now(),
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'medium', // low, medium, high
      status: 'todo', // todo, in-progress, done
      dueDate: task.dueDate || null,
      createdAt: new Date().toISOString()
    })
    saveTasks()
  }

  // 删除任务
  const deleteTask = (id) => {
    tasks.value = tasks.value.filter(task => task.id !== id)
    saveTasks()
  }

  // 更新任务状态
  const updateTaskStatus = (id, newStatus) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.status = newStatus
      saveTasks()
    }
  }

  // 计算属性
  const todoTasks = computed(() => 
    tasks.value.filter(task => task.status === 'todo')
  )

  const inProgressTasks = computed(() => 
    tasks.value.filter(task => task.status === 'in-progress')
  )

  const doneTasks = computed(() => 
    tasks.value.filter(task => task.status === 'done')
  )

  // 初始化加载
  loadTasks()

  return {
    tasks,
    todoTasks,
    inProgressTasks,
    doneTasks,
    addTask,
    deleteTask,
    updateTaskStatus,
    loadTasks
  }
})