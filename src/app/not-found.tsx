import Link from "next/link";

export default function NotFound() {
  return <section className="not-found shell"><p className="eyebrow">A THREAD OUT OF PLACE</p><h1>Let’s return<br /><em>to the story.</em></h1><p>The page you are looking for could not be found.</p><Link href="/" className="button button--dark">RETURN TO THE HOUSE</Link></section>;
}
