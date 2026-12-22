import { BooksManager } from "@/components/admin/books-manager";
import { listBooks } from "@/lib/repositories/books";

export default async function AdminBooksPage() {
  return <BooksManager initialBooks={await listBooks()} />;
}
