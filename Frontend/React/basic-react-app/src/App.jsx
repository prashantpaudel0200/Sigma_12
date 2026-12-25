import "./App.css";
import ProductTab from "./ProductTab";
import MsgBox from "./MsgBox";

function App() {
  return (
    <>
      <MsgBox userName={"Prashant"} textColor="red"/>
      <MsgBox userName={"Nishan"} textColor="brown"/>
      <MsgBox userName={"Bibek"} textColor="green"/>
      {/* <ProductTab/> */}
      </>
  )
}
export default App ;
