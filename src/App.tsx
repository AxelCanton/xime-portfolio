import Router from "./Router";
import { LanguageProvider } from "@lib/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <Router />
    </LanguageProvider>
  );
}

export default App;
