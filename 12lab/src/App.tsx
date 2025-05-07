import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import LogViewer from './components/LogViewer';

const App: React.FC = () => {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Logging System
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/logs">
            Logs
          </Button>
        </Toolbar>
      </AppBar>
      <Container>
        <Routes>
          <Route path="/logs" element={<LogViewer />} />
          <Route path="/" element={
            <div style={{ marginTop: '20px' }}>
              <Typography variant="h4" gutterBottom>
                Welcome to Logging System
              </Typography>
              <Typography variant="body1">
                Use the navigation bar to view logs or go to the home page.
              </Typography>
            </div>
          } />
        </Routes>
      </Container>
    </Router>
  );
};

export default App; 