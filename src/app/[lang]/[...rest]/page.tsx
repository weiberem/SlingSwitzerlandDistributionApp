import { notFound } from "next/navigation";

// Fängt unbekannte Unterseiten ab, damit die übersetzte 404-Seite mit Navigation erscheint.
export default function UnknownPage() {
  notFound();
}
