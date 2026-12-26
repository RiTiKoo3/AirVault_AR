import { useState } from "react";

import {
  Header,
  Footer,
  Button,
  Input,
  Modal,
  StickyCallButton
} from "./components";

const App = () => {
  const [name, setName] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <div className="min-h-screen flex flex-col">

      <Header logo="AirVault" links={links} />

      <main className="flex-1 p-6">

        <h1 className="text-3xl font-bold mb-6">
          Component Testing
        </h1>

        <div className="max-w-md space-y-4">

          <Input
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Button
            label="Open Modal"
            onClick={() => setIsOpen(true)}
          />

        </div>

        <Modal
          title="Welcome to AirVault"
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        >
          <p>Hello, {name || "Guest"}!</p>
        </Modal>

      </main>

      <Footer />

      {/* Demo number only — replace with official number */}
      <StickyCallButton phone="0000000000" />

    </div>
  );
};

export default App;