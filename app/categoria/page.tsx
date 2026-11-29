import { AuthChecker } from "@/app/auth-checker";
import { CategoriasList } from "@/app/categoria-list";

export const instant = false;

export default function CategoriasPage() {
  return (
    <AuthChecker>
      <CategoriasList />
    </AuthChecker>
  );
}
