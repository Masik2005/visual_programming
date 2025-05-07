import React, { useState, useEffect } from 'react';
import { Table, Input, Select, DatePicker, Space, Tag } from 'antd';
import dayjs from 'dayjs';

const { Search } = Input;
const { RangePicker } = DatePicker;

const LogsViewer = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    dateRange: null
  });

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
      sorter: (a, b) => a.id - b.id
    },
    {
      title: 'Дата',
      dataIndex: 'timestamp',
      render: date => dayjs(date).format('DD.MM.YYYY HH:mm:ss'),
      sorter: (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
    },
    {
      title: 'Уровень',
      dataIndex: 'level',
      render: level => {
        let color = 'default';
        if (level === 'Error') color = 'red';
        if (level === 'Warning') color = 'orange';
        return <Tag color={color}>{level}</Tag>;
      },
      filters: [
        { text: 'Info', value: 'Info' },
        { text: 'Warning', value: 'Warning' },
        { text: 'Error', value: 'Error' }
      ],
      onFilter: (value, record) => record.level === value
    },
    {
      title: 'Сообщение',
      dataIndex: 'message',
      ellipsis: true
    },
    {
      title: 'Маршрут',
      dataIndex: 'route',
      render: route => route || '-'
    },
    {
      title: 'Метод',
      dataIndex: 'method',
      render: method => method ? <Tag>{method}</Tag> : '-'
    }
  ];

  useEffect(() => {
    fetchLogs();
  }, [filters]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      
      const response = await fetch(`http://localhost:5137/api/logs?${params.toString()}`);
      const data = await response.json();
      setLogs(data);
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <Space direction="vertical" style={{ width: '100%', marginBottom: 16 }}>
        <Space>
          <Search
            placeholder="Поиск по сообщению"
            allowClear
            enterButton
            onSearch={value => setFilters({...filters, search: value})}
            style={{ width: 400 }}
          />
        </Space>
      </Space>

      <Table
        columns={columns}
        dataSource={logs}
        loading={loading}
        rowKey="id"
        scroll={{ x: true }}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          pageSizeOptions: ['10', '20', '50']
        }}
      />
    </div>
  );
};

export default LogsViewer;