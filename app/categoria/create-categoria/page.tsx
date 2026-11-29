import { AuthChecker } from "@/app/auth-checker";
import { CreateCategoriaForm } from "@/app/categoria/create-categoria";

export const instant = false;

export default function CreateCategoriaPage() {
  return (
    <AuthChecker>
      <div className="caixa-formulario">
        <CreateCategoriaForm />
      </div>
    </AuthChecker>
  );
}
