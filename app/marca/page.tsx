import { AuthChecker } from "@/app/auth-checker";
import { MarcasList } from "@/app/marca-list";

export const instant = false;

export default function MarcasPage() {
  return (
    <AuthChecker>
      <MarcasList />
    </AuthChecker>
  );
}
