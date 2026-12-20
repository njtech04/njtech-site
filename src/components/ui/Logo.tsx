import Link from "next/link";
import Image from "next/image";

export default function Logo({
  dark = false,
  priority = false,
}: {
  dark?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" aria-label="NJTECH Solution — Accueil">
      <Image
        src={dark ? "/brand/njtech-logo-light-v2.png" : "/brand/njtech-logo-v2.png"}
        alt="NJTECH Solution"
        width={356}
        height={397}
        priority={priority}
        style={{ height: "auto", width: "62px" }}
      />
    </Link>
  );
}
