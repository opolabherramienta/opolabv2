"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/** The print button: the browser's own window saves it as a PDF. */
export function PrintButton() {
  return (
    <Button onClick={() => window.print()} size="lg">
      <Icon name="note" />
      Guardar en PDF
    </Button>
  );
}
