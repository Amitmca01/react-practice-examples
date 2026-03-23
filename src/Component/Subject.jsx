import { useContext } from "react";
import { SubjectContext } from "./ContextData";

export default function Subject() {
  let message = "please select proper data";

  // direct data send krne ke leye, use 'useContext' CODE START, ye grandChild layer, check in UI
  const subject = useContext(SubjectContext);
  // direct data send krne ke leye, use 'useContext' CODE END, ye grandChild layer, check in UI
  return (
    <div style={{ backgroundColor: "red", padding: 10 }}>
      <h1>
        Subject is:{" "}
        <span style={{ color: "white" }}>{subject ? subject : message}</span>
      </h1>
    </div>
  );
}
