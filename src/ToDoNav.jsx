import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export default function ToDoNav() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
         <img 
  src="https://cdn.vectorstock.com/i/1000v/02/30/photo-icon-vector-21180230.jpg"
  alt="menu"
  style={{ width: 32, height: 32, marginRight: 8 }}
/>

          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            React ToDos
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
