import { useRecoilValue } from "recoil";
import {isLoggedInState} from "./state/authState";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";

export default function App() {
  const isLoggedIn = useRecoilValue(isLoggedInState);

  return (
    <div>
      {
        isLoggedIn ? <Dashboard /> : <Auth />
      }
    </div>
  )
}
