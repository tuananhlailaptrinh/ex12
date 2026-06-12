import { useState } from 'react'
import './App.css'

// 1. Counter Component
function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div className="exercise-card">
      <div className="card-title-section">
        <h2>1. Counter Component</h2>
        <span className="exercise-tag">Exercise 1</span>
      </div>
      <p className="card-description">
        A simple counter component that increments a number every time a button is clicked.
      </p>
      <div className="playground">
        <div className="counter-value">{count}</div>
        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Increment
          </button>
          <button className="btn btn-secondary" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

// 2. Controlled Input Field Component
function ControlledInput() {
  const [text, setText] = useState('')
  return (
    <div className="exercise-card">
      <div className="card-title-section">
        <h2>2. Controlled Input Field</h2>
        <span className="exercise-tag">Exercise 2</span>
      </div>
      <p className="card-description">
        An input field component that allows a user to type in text and displays the text in real-time.
      </p>
      <div className="playground">
        <div className="form-group">
          <label className="form-label" htmlFor="input-field">Type something:</label>
          <input
            id="input-field"
            type="text"
            className="form-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type anything here..."
          />
        </div>
        <div className="output-display">
          <div className="output-label">Real-time Output:</div>
          <div className="output-value">
            {text || <span className="empty-state">No text typed yet.</span>}
          </div>
        </div>
      </div>
    </div>
  )
}

// 3. Toggle Visibility Component
function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(false)
  return (
    <div className="exercise-card">
      <div className="card-title-section">
        <h2>3. Toggle Visibility</h2>
        <span className="exercise-tag">Exercise 3</span>
      </div>
      <p className="card-description">
        A component that toggles the visibility of a piece of text when a button is clicked. 
        Initially, the text is hidden and there is only a show button.
      </p>
      <div className="playground">
        <div className="btn-group">
          <button className="btn btn-primary" onClick={() => setIsVisible(!isVisible)}>
            {isVisible ? 'Hide Content' : 'Show Content'}
          </button>
        </div>
        {isVisible && (
          <div className="visibility-text" style={{ animation: 'fadeIn 0.3s ease-out' }}>
            🎉 <strong>Congratulations!</strong> You have successfully toggled the visibility state of this text block.
          </div>
        )}
      </div>
    </div>
  )
}

// 4. Todo List Component
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Review React useState guidelines' },
    { id: 2, text: 'Submit assignment deliverables' }
  ])
  const [newTodo, setNewTodo] = useState('')

  const handleAddTodo = (e) => {
    e.preventDefault()
    if (!newTodo.trim()) return
    const newItem = {
      id: Date.now(),
      text: newTodo.trim()
    }
    setTodos([...todos, newItem])
    setNewTodo('')
  }

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="exercise-card">
      <div className="card-title-section">
        <h2>4. Todo List</h2>
        <span className="exercise-tag">Exercise 4</span>
      </div>
      <p className="card-description">
        A simple Todo List component that allows users to add new items and delete items once they are completed.
      </p>
      <div className="playground">
        <form onSubmit={handleAddTodo} className="form-group" style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', flexDirection: 'row' }}>
          <div style={{ flex: 1 }}>
            <label className="form-label" htmlFor="todo-input">New Todo Item:</label>
            <input
              id="todo-input"
              type="text"
              className="form-input"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="e.g. Write clean code"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ height: '48px', padding: '0 20px' }}>
            Add
          </button>
        </form>
        
        <ul className="list-container">
          {todos.length === 0 ? (
            <li className="empty-state">No items left. All done! ✨</li>
          ) : (
            todos.map(todo => (
              <li key={todo.id} className="list-item" style={{ animation: 'fadeIn 0.25s ease' }}>
                <span>{todo.text}</span>
                <button 
                  className="btn btn-danger" 
                  onClick={() => handleDeleteTodo(todo.id)}
                  title="Remove this item"
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}

// 5. Color Switcher Component
function ColorSwitcher() {
  const [color, setColor] = useState('transparent')
  
  const colorMap = {
    transparent: { bg: 'transparent', border: 'var(--border)', text: 'var(--text-h)', label: 'Default' },
    red: { bg: '#ef4444', border: '#b91c1c', text: '#ffffff', label: 'Crimson Red' },
    blue: { bg: '#3b82f6', border: '#1d4ed8', text: '#ffffff', label: 'Royal Blue' },
    green: { bg: '#10b981', border: '#047857', text: '#ffffff', label: 'Emerald Green' },
    yellow: { bg: '#eab308', border: '#a16207', text: '#000000', label: 'Amber Yellow' }
  }

  const activeColor = colorMap[color] || colorMap['transparent']

  return (
    <div className="exercise-card">
      <div className="card-title-section">
        <h2>5. Color Switcher</h2>
        <span className="exercise-tag">Exercise 5</span>
      </div>
      <p className="card-description">
        Change the background color of a container dynamically by selecting a color option from the dropdown list.
      </p>
      <div className="playground">
        <div className="form-group">
          <label className="form-label" htmlFor="color-picker">Choose Background Color:</label>
          <select 
            id="color-picker" 
            className="form-select"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          >
            <option value="transparent">Default (No background)</option>
            <option value="red">Red</option>
            <option value="blue">Blue</option>
            <option value="green">Green</option>
            <option value="yellow">Yellow</option>
          </select>
        </div>
        
        <div 
          className="color-preview-box"
          style={{
            backgroundColor: activeColor.bg,
            color: activeColor.text,
            borderColor: activeColor.border,
            borderStyle: color === 'transparent' ? 'dashed' : 'solid'
          }}
        >
          {color === 'transparent' ? (
            <span style={{ color: 'var(--text)' }}>Preview Area (Transparent)</span>
          ) : (
            <span>Active: {activeColor.label}</span>
          )}
        </div>
      </div>
    </div>
  )
}

// 6. Search Filter Component
function SearchFilter() {
  const [query, setQuery] = useState('')
  const items = [
    'HTML5 Semantic Elements',
    'CSS Flexbox & Grid layouts',
    'JavaScript ES6+ Classes & Modules',
    'React Hooks (useState, useEffect)',
    'Next.js Server Components',
    'TypeScript Interfaces & Types',
    'Redux & Toolkit State Management',
    'Vite Frontend Bundler',
    'Node.js & Express Backends',
    'Web Accessibility (A11y)'
  ]

  const filteredItems = items.filter(item => 
    item.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="exercise-card">
      <div className="card-title-section">
        <h2>6. Search Filter</h2>
        <span className="exercise-tag">Exercise 6</span>
      </div>
      <p className="card-description">
        Filter a list of popular frontend technologies based on your search query in real-time.
      </p>
      <div className="playground">
        <div className="form-group">
          <label className="form-label" htmlFor="search-input">Search list:</label>
          <input
            id="search-input"
            type="text"
            className="form-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type query to filter..."
          />
        </div>
        
        <ul className="list-container">
          {filteredItems.length === 0 ? (
            <li className="empty-state">No matching technologies found.</li>
          ) : (
            filteredItems.map((item, idx) => (
              <li key={idx} className="list-item">
                {item}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}

// 7. Drag and Drop List Component
function DragAndDropList() {
  const [items, setItems] = useState([
    '🥇 Item A: React Component Tree',
    '🥈 Item B: State Management Lifecycle',
    '🥉 Item C: Props Validation & Types',
    '✨ Item D: Virtual DOM Reconciliation',
    '⚡ Item E: Event Handlers & Hooks'
  ])
  const [draggingItem, setDraggingItem] = useState(null)

  const handleDragStart = (e, index) => {
    setDraggingItem(index)
    e.dataTransfer.effectAllowed = 'move'
    // fallback for older browsers
    e.dataTransfer.setData('text/plain', index.toString())
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    if (draggingItem === null || draggingItem === index) return

    const newItems = [...items]
    const targetItem = newItems[draggingItem]
    
    // Remove from previous index and insert to new index
    newItems.splice(draggingItem, 1)
    newItems.splice(index, 0, targetItem)
    
    setDraggingItem(index)
    setItems(newItems)
  }

  const handleDragEnd = () => {
    setDraggingItem(null)
  }

  return (
    <div className="exercise-card">
      <div className="card-title-section">
        <h2>7. Drag & Drop List</h2>
        <span className="exercise-tag">Exercise 7</span>
      </div>
      <p className="card-description">
        Reorder the list of React concepts below by dragging and dropping items directly.
      </p>
      <div className="playground">
        <ul className="list-container">
          {items.map((item, index) => (
            <li
              key={index}
              className={`list-item dnd-item ${draggingItem === index ? 'dragging' : ''}`}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
            >
              <div className="drag-handle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="12" r="1"></circle>
                  <circle cx="9" cy="5" r="1"></circle>
                  <circle cx="9" cy="19" r="1"></circle>
                  <circle cx="15" cy="12" r="1"></circle>
                  <circle cx="15" cy="5" r="1"></circle>
                  <circle cx="15" cy="19" r="1"></circle>
                </svg>
              </div>
              <span style={{ fontWeight: 500 }}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// Main App Dashboard Layout
function App() {
  const [activeTab, setActiveTab] = useState('all')

  const tabs = [
    { id: 'all', name: 'All Exercises' },
    { id: 'counter', name: '1. Counter' },
    { id: 'input', name: '2. Input Field' },
    { id: 'toggle', name: '3. Toggle' },
    { id: 'todo', name: '4. Todo List' },
    { id: 'color', name: '5. Color Switcher' },
    { id: 'search', name: '6. Search' },
    { id: 'dnd', name: '7. Drag & Drop' }
  ]

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Exercise 12: React useState Hook</h1>
        <p>
          A gorgeous interactive playground demonstrating the power and flexibility of state management in React functional components.
        </p>
      </header>

      <nav className="tabs-navigation">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.name}
          </button>
        ))}
      </nav>

      <main className="exercise-display-area">
        {(activeTab === 'all' || activeTab === 'counter') && <Counter />}
        {(activeTab === 'all' || activeTab === 'input') && <ControlledInput />}
        {(activeTab === 'all' || activeTab === 'toggle') && <ToggleVisibility />}
        {(activeTab === 'all' || activeTab === 'todo') && <TodoList />}
        {(activeTab === 'all' || activeTab === 'color') && <ColorSwitcher />}
        {(activeTab === 'all' || activeTab === 'search') && <SearchFilter />}
        {(activeTab === 'all' || activeTab === 'dnd') && <DragAndDropList />}
      </main>
    </div>
  )
}

export default App
