import "./App.css";
import { Greeting } from "./components/Greeting";
import { Message } from "./components/Message";
import { Button } from "./components/Button";
const handleButtonClick = () => {
  console.log("ти натиснув кнопку:)");
};
function App() {
  return (
    <>
      <Greeting name="Іван" />
      <Message text="Привіт!" />
      <Button onClick={handleButtonClick} />
    </>
  );
}

export default App;
