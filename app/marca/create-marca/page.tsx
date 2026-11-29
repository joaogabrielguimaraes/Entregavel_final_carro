import { AuthChecker } from "@/app/auth-checker";
import { CreateMarcaForm } from "@/app/marca/create-marca";

export const instant = false;

export default function CreateMarcaPage() {
  return (
    <AuthChecker>
      <div className="caixa-formulario">
        <CreateMarcaForm />
      </div>
    </AuthChecker>
  );
}
