import { useSettings } from "../context/SettingsContext";

function PreviewCard() {
  const { theme, language } = useSettings();

  return (
    <div>
      <h3>Preview</h3>
      <p>Theme: {theme}</p>
      <p>Language: {language}</p>
      <p>
        {language === "en"
          ? "This is your preference preview."
          : "นี่คือหน้าตัวอย่างการตั้งค่า"}
      </p>
    </div>
  );
}

export default PreviewCard;
