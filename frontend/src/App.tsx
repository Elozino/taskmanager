import { BrowserRouter, Route, Routes } from "react-router-dom"
import PrivateRoutes from "./routes/PrivateRoutes"
import { Login, SignUp } from "./pages/auth"
import { CreateTask, Dashboard, ManageTasks, ManageUsers } from "./pages/admin"
import { MyTasks, UserDashboard } from "./pages/user"


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* admin routes */}
        <Route element={<PrivateRoutes allowedRoles={['admin']} />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/tasks" element={<ManageTasks />} />
          <Route path="/admin/create-task" element={<CreateTask />} />
          <Route path="/admin/users" element={<ManageUsers />} />
        </Route>

        {/* user routes */}
        <Route element={<PrivateRoutes allowedRoles={['member']} />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/my-tasks" element={<MyTasks />} />
          <Route path="/user/task-details/:id" element={<MyTasks />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
