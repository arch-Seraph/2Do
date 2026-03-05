import Header1 from './components/Header1';
import Footer from './components/footer';
import Todos from './components/todos';
import CssBaseline from "@mui/material/CssBaseline";

function App() {
  return (
    <>
      <CssBaseline />
      <Header1 title="2do"/>
      <Todos/>
      <Footer/>
    </>
  );
}

export default App;
