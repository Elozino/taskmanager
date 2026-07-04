import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import PrivateRoutes from "./routes/PrivateRoutes";
import { Login, SignUp } from "./pages/auth";
import { CreateTask, Dashboard, ManageTasks, ManageUsers } from "./pages/admin";
import { MyTasks, UserDashboard, ViewTaskDetails } from "./pages/user";
import { useAuthContext } from "./context/AuthContext";
import Profile from "./pages/Profile";
import { LoadingState } from "./components/states/AsyncState";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* admin routes */}
        <Route element={<PrivateRoutes allowedRoles={["admin"]} />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/tasks" element={<ManageTasks />} />
          <Route path="/admin/create-task" element={<CreateTask />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/profile" element={<Profile />} />
        </Route>

        {/* user routes */}
        <Route element={<PrivateRoutes allowedRoles={["member"]} />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/my-tasks" element={<MyTasks />} />
          <Route path="/user/task-details/:id" element={<ViewTaskDetails />} />
          <Route path="/user/profile" element={<Profile />} />
        </Route>

        <Route path="/" element={<Root />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

const Root = () => {
  const { user, appLoading } = useAuthContext();

  if (appLoading) {
    return (
      <main className="min-h-screen bg-mist p-6 dark:bg-[#0b0d14]">
        <LoadingState
          title="Preparing StellarOps"
          description="Checking your session and loading your workspace."
        />
      </main>
    );
  }

  if (!user) return <Navigate to="/login" />;

  return user?.role === "admin" ? (
    <Navigate to="/admin/dashboard" />
  ) : (
    <Navigate to="/user/dashboard" />
  );
};
