"use client";

import Button from "@/app/components/ui/Button";

const PrintButton = () => (
  <Button variant="outline" onClick={() => window.print()}>
    Print
  </Button>
);

export default PrintButton;
