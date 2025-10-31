import Header from "./components/Header";
import React, { useState } from 'react';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = () => {
    // simulate login
    setUser({ email: "student@example.com", name: "" });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div>
      <Header user={user} onLogin={handleLogin} onLogout={handleLogout} />
      <main>
        {/* Other pages/components go here */}
      </main>
    </div>
  );
}
export default App;
