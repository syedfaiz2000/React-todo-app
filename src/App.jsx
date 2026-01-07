import { useState } from 'react';
import { Trash2, Plus, CheckCircle, Circle, Calendar, Tag, Filter } from 'lucide-react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');

  const categories = ['Personal', 'Work', 'Shopping', 'Health', 'Other'];
  const priorities = ['Low', 'Medium', 'High'];

  const addTodo = () => {
    if (input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input,
        completed: false,
        category: category,
        dueDate: dueDate,
        priority: priority,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, newTodo]);
      setInput('');
      setDueDate('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  const getPriorityColor = (p) => {
    if (p === 'High') return 'text-red-600 bg-red-50';
    if (p === 'Medium') return 'text-yellow-600 bg-yellow-50';
    if (p === 'Low') return 'text-green-600 bg-green-50';
    return 'text-gray-600 bg-gray-50';
  };

  const getCategoryColor = (cat) => {
    const colors = {
      'Personal': 'bg-blue-100 text-blue-700',
      'Work': 'bg-purple-100 text-purple-700',
      'Shopping': 'bg-pink-100 text-pink-700',
      'Health': 'bg-green-100 text-green-700',
      'Other': 'bg-gray-100 text-gray-700'
    };
    return colors[cat] || 'bg-gray-100 text-gray-700';
  };

  const filteredTodos = todos.filter(todo => {
    if (filterCategory !== 'All' && todo.category !== filterCategory) return false;
    if (filterPriority !== 'All' && todo.priority !== filterPriority) return false;
    return true;
  });

  const completedCount = filteredTodos.filter(t => t.completed).length;

  const isOverdue = (date) => {
    if (!date) return false;
    return new Date(date) < new Date();
  };

  const getBorderColor = (p) => {
    if (p === 'High') return '#dc2626';
    if (p === 'Medium') return '#f59e0b';
    return '#10b981';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-2">
              Advanced Todo List
            </h1>
            <p className="text-gray-500">
              {completedCount} of {filteredTodos.length} tasks completed
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              placeholder="What needs to be done?"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 transition mb-4"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Tag size={16} className="inline mr-1" />
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar size={16} className="inline mr-1" />
                  Due Date
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500"
                >
                  {priorities.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={addTodo}
              className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2 font-medium"
            >
              <Plus size={20} />
              Add Task
            </button>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Filter size={18} className="text-gray-600" />
              <span className="font-medium text-gray-700">Filters</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Category</label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="All">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Priority</label>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="All">All Priorities</option>
                  {priorities.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                {todos.length === 0 ? "No tasks yet. Add one to get started!" : "No tasks match your filters."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTodos.map(todo => (
                <div
                  key={todo.id}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition group border-l-4"
                  style={{ borderLeftColor: getBorderColor(todo.priority) }}
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className="flex-shrink-0 text-indigo-600 hover:text-indigo-700 transition mt-1"
                  >
                    {todo.completed ? (
                      <CheckCircle size={24} fill="currentColor" />
                    ) : (
                      <Circle size={24} />
                    )}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <span className={`block text-lg mb-2 ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-800 font-medium'}`}>
                      {todo.text}
                    </span>
                    
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(todo.category)}`}>
                        {todo.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(todo.priority)}`}>
                        {todo.priority}
                      </span>
                      {todo.dueDate && (
                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${isOverdue(todo.dueDate) && !todo.completed ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-700'}`}>
                          <Calendar size={12} />
                          {new Date(todo.dueDate).toLocaleDateString()}
                          {isOverdue(todo.dueDate) && !todo.completed && ' (Overdue)'}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="flex-shrink-0 text-red-500 hover:text-red-700 transition opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {todos.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center text-sm text-gray-600">
                <div className="space-x-4">
                  <span className="font-medium">{todos.filter(t => !t.completed).length} pending</span>
                  <span className="font-medium">{todos.filter(t => t.completed).length} completed</span>
                  <span className="text-gray-400">Total: {todos.length}</span>
                </div>
                {todos.some(t => t.completed) && (
                  <button
                    onClick={clearCompleted}
                    className="text-red-500 hover:text-red-700 transition font-medium"
                  >
                    Clear completed
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}