import { RouterProvider } from "react-router-dom";
import "./App.css";
import routes from "./routes/Routes";
import { Provider } from "react-redux";
import store from "./store/store";
import { Toaster } from "sonner";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./theme/theme";
import SocketInitializer from "./components/SocketInitializer";

function App() {
  return (
    <>
    
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Toaster richColors position="top-right" closeButton />
        <Provider store={store}>
          <SocketInitializer />
         
          <RouterProvider router={routes} />
        </Provider>
      </ThemeProvider>
    </>
  );
}

export default App;
