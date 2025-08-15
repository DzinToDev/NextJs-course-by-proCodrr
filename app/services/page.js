import Link from "next/link";
export default function Services() {
    return (
      <>
        <h1>welcome to services route</h1>
        <Link href="/">Home</Link>
        <p>
        <Link href="/services/webDev">webDev</Link>
        </p>
        <p>
        <Link href="/services/webDesign">webDesign</Link>
        </p>
      </>
    );
  }