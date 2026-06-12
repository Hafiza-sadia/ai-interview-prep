import { RouterProvider } from "react-router-dom";
import { router } from "./app.routes";
// AuthProvider ko import kiya
import { AuthProvider } from "./features/auth/auth.context.jsx"; 

function App() {
  return (
    // Pure routing system ko AuthProvider ke andar wrap kar diya
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;