import "./App.css";
import Business from "./components/business/Business";

function App() {
  return (
    <>
      <Business
        image=""
        name="MarginOtto Pizzeria"
        address="1010 Paddington Way"
        city="Bordertown"
        state="NY"
        zipcode="10101"
        category="ITALIAN"
        rating="4.5 stars"
        reviewCount="90 reviews"
      />
    </>
  );
}

export default App;
