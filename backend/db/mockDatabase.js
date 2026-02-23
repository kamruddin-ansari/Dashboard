// Mock in-memory database for development (no PostgreSQL required)
let users = []
let tasks = []
let nextUserId = 1
let nextTaskId = 1

export const mockDb = {
  // User operations
  async getUserByEmail(email) {
    return users.find(u => u.email === email)
  },

  async createUser(name, email, hashedPassword) {
    const user = {
      id: nextUserId++,
      name,
      email,
      password: hashedPassword,
      created_at: new Date(),
      updated_at: new Date()
    }
    users.push(user)
    return user
  },

  // Task operations
  async getUserTasks(userId) {
    return tasks.filter(t => t.user_id === userId)
  },

  async getTaskById(taskId, userId) {
    return tasks.find(t => t.id === taskId && t.user_id === userId)
  },

  async createTask(userId, title, description, priority, status) {
    const task = {
      id: nextTaskId++,
      user_id: userId,
      title,
      description,
      priority,
      status,
      created_at: new Date(),
      updated_at: new Date()
    }
    tasks.push(task)
    return task
  },

  async updateTask(taskId, userId, title, description, priority, status) {
    const task = tasks.find(t => t.id === taskId && t.user_id === userId)
    if (!task) return null
    
    task.title = title
    task.description = description
    task.priority = priority
    task.status = status
    task.updated_at = new Date()
    return task
  },

  async deleteTask(taskId, userId) {
    const index = tasks.findIndex(t => t.id === taskId && t.user_id === userId)
    if (index === -1) return false
    tasks.splice(index, 1)
    return true
  }
}

export default mockDb
