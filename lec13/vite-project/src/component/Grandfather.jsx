import Father from "./Father";
import { SecretContext } from "../SecretContext";

function Grandfather() {
  const secret = "sona bade w ke niche hai";

  return (
    <SecretContext.Provider value={secret}>
      <Father />
    </SecretContext.Provider>
  );
}

export default Grandfather;