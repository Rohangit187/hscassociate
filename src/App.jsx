
import { Routes, Route } from "react-router-dom";

import Homepage from "./Homepage";
import AboutUsPage from "./AboutUsPage";
import ContactFormpage from "./ContactFormpage";
import FloatingWhatsApp from "./FloatingWhatsApp";
import FloatingCall from "./FloatingContact";
import Servicepage from "./Servicepage";

const App = () => {
  return (
    <div>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Homepage />} />

        {/* About Us Page */}
        <Route path="/about" element={<AboutUsPage />} />

        {/* Services Page */}
        <Route path="/services" element={<Servicepage />} />

        {/* Contact Page */}
        <Route path="/contact" element={<ContactFormpage />} />
      </Routes>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Floating Call Button */}
      <FloatingCall />
    </div>
  );
};

export default App;
