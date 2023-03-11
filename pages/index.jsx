import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ fontFamily: 'system-ui', padding: '1rem' }}>
      <h1>GSP vs GSSP</h1>
      <ul>
        <li>
          <Link href="/catalog/a">
            <a>GSP /catalog/a</a>
          </Link>
        </li>
        <li>
          <Link href="/live/x">
            <a>GSSP /live/x</a>
          </Link>
        </li>
        <li>
          <Link href="/catalog/missing">
            <a>notFound</a>
          </Link>
        </li>
      </ul>
    </div>
  );
}