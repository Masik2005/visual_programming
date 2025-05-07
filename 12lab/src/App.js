import React, { useState } from 'react';
import CommentsTable from './components/CommentsTable/CommentsTable';
import LogsTable from './components/LogsViewer';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('comments'); // 'comments' или 'logs'

  return (
    <div className="App">
      <div className="tabs">
        <button 
          className={activeTab === 'comments' ? 'active' : ''}
          onClick={() => setActiveTab('comments')}
        >
          Комментарии
        </button>
        <button 
          className={activeTab === 'logs' ? 'active' : ''}
          onClick={() => setActiveTab('logs')}
        >
          Логи
        </button>
      </div>

      {activeTab === 'comments' ? <CommentsTable /> : <LogsTable />}
    </div>
  );
}

export default App;