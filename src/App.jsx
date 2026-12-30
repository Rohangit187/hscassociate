
import { Routes, Route } from "react-router-dom";

import Homepage from "./Homepage";
import AboutUsPage from "./AboutUsPage";
import ContactFormpage from "./ContactFormpage";
import FloatingWhatsApp from "./FloatingWhatsApp";
import FloatingCall from "./FloatingContact";
import Servicepage from "./Servicepage";
import PrivacyPolicy from "./PrivacyPolicy";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Website Pages */}
      <main className="flex-grow">
        <Routes>

          {/* Home Page */}
          <Route path="/" element={<Homepage />} />

          {/* About Us Page */}
          <Route path="/about" element={<AboutUsPage />} />

          {/* Services Page */}
          <Route path="/services" element={<Servicepage />} />

          {/* Contact Page */}
          <Route path="/contact" element={<ContactFormpage />} />

          {/* Privacy Policy Page */}
          <Route
            path="/PrivacyPolicy"
            element={<PrivacyPolicy />}
          />

          {/* 404 Page - Redirect to Home */}
          <Route path="*" element={<Homepage />} />

        </Routes>
      </main>

      {/* Website Footer */}
   

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Floating Call Button */}
      <FloatingCall />

    </div>
  );
};

export default App;
