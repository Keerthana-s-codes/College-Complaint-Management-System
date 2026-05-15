import { Toaster } from "react-hot-toast";

const ToasterProvider = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3500,
        style: {
          background: "rgba(2,6,23,0.9)",
          color: "#fff",
          borderRadius: "14px",
          border: "1px solid rgba(148,163,184,0.25)",
          backdropFilter: "blur(10px)"
        }
      }}
    />
  );
};

export default ToasterProvider;

