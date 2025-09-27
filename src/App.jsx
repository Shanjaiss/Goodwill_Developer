import { RouterProvider } from "react-router-dom";
import "./assets/css/index.css";
import { routes } from "./routes/Routes";

function App() {
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
