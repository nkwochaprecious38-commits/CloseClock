import Link from "next/link";
export default function NotFound() { return <div className="grid min-h-screen place-items-center px-6 text-center"><div><p className="eyebrow">404</p><h1 className="h-xl mt-3">Page not found</h1><Link href="/" className="btn btn-dark mt-8">Back home</Link></div></div>; }
