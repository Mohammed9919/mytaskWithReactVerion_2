import "./App.css";
import TodoLit from "./TodoListPoject/TodoLIst";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ToastProvider } from "./contexts/ToastContext";
import TodosProvider from "./contexts/todosContext";

// we use this function to make font in all compontent , use inline style if you want add for one componet
// we get this way form mui docmumention , not save anything
const theme = createTheme({
  typography: {
    fontFamily: ["mycairofont"]
  },
  palette: {
    primary: {
      main: "#dd2c00"
    }
  }
});



// provide the font for all componet
function App() {
  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
        <ToastProvider>
          <div
            className="App"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100vh",
              backgroundColor: "#191b1f",
              direction: "rtl"
            }}
          >
              <TodoLit />
          </div>
        </ToastProvider>
      </TodosProvider>
    </ThemeProvider>
  );
}

export default App;
