import { useContext } from "react";
import { SecretContext } from "../SecretContext";
function Child() {
  const secret = useContext(SecretContext);

  return <h3>{secret}</h3>;
}

export default Child;