import "./App.css";

function App() {
  const goToProfile = () => {
    if (
      typeof window !== "undefined" &&
      window.webkit?.messageHandlers?.nativeApp
    ) {
      window.webkit.messageHandlers.nativeApp.postMessage({
        action: "goToProfile",
      });
    }
  };

  return (
    <button type="button" onClick={goToProfile}>
      프로필로 이동
    </button>
  );
}

export default App;
