import { useState } from 'react'
import CssBaseline from "@mui/material/CssBaseline"
import ToDoDisplay from './toDoDisplay'
import ToDoNav from './ToDoNav'
function App() {
  const [count, setCount] = useState(0)

  return (<>
  <CssBaseline/>
 <ToDoNav/>
  <ToDoDisplay/>
  </>

  )
}

export default App
