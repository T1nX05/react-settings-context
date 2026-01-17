import { SettingsProvider } from "./context/SettingsContext";
import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";

function App() {
  return (
    <SettingsProvider>
      <div>
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </SettingsProvider>
  );
}

export default App;
