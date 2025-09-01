import "./App.css";
import Header from "./components/Header/Header.jsx";
import ImageSlider from "./components/ImageSlider/ImageSlider.jsx";
import Summary from "./components/Summary/Summary.jsx";

function App() {
  return (
    <div className="App">
      <Header />
      <div className="layout-cont">
        <ImageSlider />
        <Summary />
      </div>
    </div>
  );
}

export default App;
