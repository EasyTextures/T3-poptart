import type { index } from "drizzle-orm/gel-core";
import Link from "next/link";

      const mockUrls = ["https://hsp6aqjq5l.ufs.sh/f/Amyzs5GHTxPOgDdySqJxjsSUE0CILk7Bqti4Ra59cy1rfeVv","https://hsp6aqjq5l.ufs.sh/f/Amyzs5GHTxPOy6fcghpOK3cWDhl0TYfzFZnsgQAtSiJPa6IH","https://hsp6aqjq5l.ufs.sh/f/Amyzs5GHTxPOaoHOn4vyt7xHMNY6QvIg0PRAl4Wi2b8DVmJe"]
      const imagedescr = ["chicdude", "mughat" , "basman"]
      const mockImages = mockUrls.map ((url, index) => ({id: index + 1,url,})) ; 

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#2e026d] to-[#15162c] text-white">
      <Link href = "/layer02">click</Link>
    </main>
  );
}
#fsidhf