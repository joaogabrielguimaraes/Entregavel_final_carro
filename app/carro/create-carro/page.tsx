import { AuthChecker } from "@/app/auth-checker";
import { CreateCarroForm } from "@/app/carro/create-carro";
import { listCategorias } from "@/server/categoria";
import { listMarcas } from "@/server/marca";

export const instant = false;

export default async function CreateCarroPage() {
  const marcas = await listMarcas();
  const categorias = await listCategorias();

  return (
    <AuthChecker>
      <div className="caixa-formulario">
        <CreateCarroForm marcas={marcas} categorias={categorias} />
      </div>
    </AuthChecker>
  );
}
