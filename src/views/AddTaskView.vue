<template>
    <div class="add-task">
        <h1>✚ 新建任务</h1>

        <form @submit.prevent="handleSubmit" class="task-form">
            <div class="form-group">
                <label>任务标题<span class="required">*</span></label>
                <input 
                v-model="form.title"
                 type="text"
                 placeholder="请输入任务标题"
                 required
                 >
            </div>

            <div class="form-group">
                <label>任务描述</label>
                <textarea v-model="form.description"
                placeholder="详细描述这个任务…"
                rows="4"></textarea>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label>优先级</label>
                    <select v-model="form.priority">
                        <option value="low">低</option>
                        <option value="medium" selected>中</option>
                        <option value="high">高</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>截止日期</label>
                    <input 
                        v-model="form.dueDate" 
                        type="date"
                    >
                </div>
            </div>

            <div class="form-actions">
                <!-- <button type="button" @click="goBack" class="btn-seconfary">取消</button> -->
                 <button type="button" @click="reSet" class="btn-seconfary">重置</button>
                <button type="submit" class="btn-primary">创建任务</button>
            </div>
        </form>
    </div>
</template>

<script setup>
import {ref}from'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const router = useRouter()
const taskStore = useTaskStore()

const form =ref({
    title:'',
    description:'',
    priority:'medium',
    dueDate:''
})

const handleSubmit=()=>{
    if(!form.value.title.trim()){
        alert('请输入人物标题')
        return
    }

    taskStore.addTask(form.value)

    alert('✅ 任务创建成功')
    form.value = { title: '', description: '', priority: 'medium', dueDate: '' }

    // 创建成功后跳转到看板
    router.push('/')

    
}

// const goBack = () => {
//         router.push('/')
//     }

const reSet=()=>{
    form.value = { title: '', description: '', priority: 'medium', dueDate: '' }
}
</script>

<style scoped>
.add-task {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.task-form {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #374151;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

input, select, textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: #3b82f6;
}

.form-actions {
  margin-top: 30px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn-primary {
  background: #3b82f6;
  color: white;
  padding: 12px 28px;
  border: none;
  border-radius: 8px;
  font-size: 1.05rem;
  cursor: pointer;
}

.btn-secondary {
  background: #e5e7eb;
  color: #374151;
  padding: 12px 28px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.required {
  color: #ef4444;
}
</style>