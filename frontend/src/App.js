import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Landing from "@/pages/Landing";
import ChatWidget from "@/components/ChatWidget";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="*" element={<Landing />} />
        </Routes>
        <ChatWidget />
      </BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            border: "2px solid #0A0A0A",
            borderRadius: 0,
            background: "#FFFFFF",
            color: "#0A0A0A",
            fontFamily: "IBM Plex Sans, sans-serif",
            boxShadow: "6px 6px 0px 0px #0A0A0A",
          },
        }}
      />
    </div>
  );
}

export default App;
