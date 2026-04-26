import { Toaster } from "react-hot-toast";

export default function AppProvider({ children }) {
  return (
    <>
      {children}

      {/* 🔥 global toast */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />
    </>
  );
}
