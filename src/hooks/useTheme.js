import { useEffect, useState } from "react";

function useTheme() {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {

    localStorage.setItem("theme", theme);

    if (theme === "dark") {
      document.body.classList.add("bg-primary");
    } else {
      document.body.classList.remove("bg-primary");
    }

  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return {
    theme,
    toggleTheme,
  };
}

export default useTheme;