import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export function EnvVarWarning() {
  return (
    <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto sm:gap-4">
      <Badge
        variant={"outline"}
        className="max-w-full whitespace-normal text-center font-normal leading-snug"
      >
        Supabase environment variables required
      </Badge>
      <div className="flex gap-2">
        <Button size="sm" variant={"outline"} disabled>
          Sign in
        </Button>
        <Button size="sm" variant={"default"} disabled>
          Sign up
        </Button>
      </div>
    </div>
  );
}
