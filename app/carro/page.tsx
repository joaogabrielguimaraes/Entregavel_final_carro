import { AuthChecker } from "@/app/auth-checker";
import { CarrosList } from "@/app/carro-list";

export const instant = false;

export default function CarrosPage() {
  return (
    <AuthChecker>
      <CarrosList />
    </AuthChecker>
  );
}
