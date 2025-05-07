import React, { useState } from 'react';
import './DataSet.css';

const DataSet = ({ 
  data, 
  columns, 
  loading, 
  onSelectionChange, 
  onCellUpdate 
}) => {
  const [selectedRows, setSelectedRows] = useState([]);

  const handleRowSelect = (id) => {
    const newSelectedRows = selectedRows.includes(id)
      ? selectedRows.filter(rowId => rowId !== id)  // Убираем строку из выделенных
      : [...selectedRows, id];  // Добавляем строку в выделенные
    
    setSelectedRows(newSelectedRows);
    onSelectionChange(newSelectedRows);
  };

  const handleCellUpdate = (rowId, columnKey, newValue) => {
    onCellUpdate(rowId, { [columnKey]: newValue });
  };

  return (
    <div className="data-set">
      {loading && <div className="loading">Loading...</div>}
      
      <table>
        <thead>
          <tr>
            <th></th>
            {columns.map(column => (
              <th key={column.key}>{column.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr 
              key={row.id} 
              className={selectedRows.includes(row.id) ? 'selected' : ''} 
              onClick={() => handleRowSelect(row.id)}  // Обработчик клика по строке
            >
              <td>
                <input
                  type="checkbox"
                  checked={selectedRows.includes(row.id)}
                  onChange={() => handleRowSelect(row.id)}  // Обработчик изменения состояния чекбокса
                />
              </td>
              {columns.map(column => (
                <td key={`${row.id}-${column.key}`}>
                  {column.editable ? (
                    <EditableCell
                      value={row[column.key]}
                      onUpdate={(newValue) => 
                        handleCellUpdate(row.id, column.key, newValue)
                      }
                    />
                  ) : (
                    row[column.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const EditableCell = ({ value, onUpdate }) => {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);

  const handleSave = () => {
    onUpdate(editValue);
    setEditing(false);
  };

  return editing ? (
    <div className="editable-cell">
      <input
        type="text"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onBlur={handleSave}
        onKeyPress={(e) => e.key === 'Enter' && handleSave()}
        autoFocus
      />
    </div>
  ) : (
    <div className="editable-cell" onClick={() => setEditing(true)}>
      {value}
    </div>
  );
};

export default DataSet;
