import "./App.css";
import { Greeting } from "./components/Greeting";
import { Message } from "./components/Message";
import { Button } from "./components/Button";
function App() {
  return (
    <>
      <Greeting name="Іван" />
      <Message text="Привіт!" />
      <Button />
    </>
  );
}

export default App;
