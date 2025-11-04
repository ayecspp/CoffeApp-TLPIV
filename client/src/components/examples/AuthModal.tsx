import AuthModal from "../AuthModal";
import { ThemeProvider } from "../ThemeProvider";

export default function AuthModalExample() {
  return (
    <ThemeProvider>
      <AuthModal
        isOpen={true}
        onClose={() => console.log("Close auth modal")}
        onLogin={(username, password) =>
          console.log("Login:", username, password)
        }
        onRegister={(username, password) =>
          console.log("Register:", username, password)
        }
      />
    </ThemeProvider>
  );
}
