import { STATIC_ITEMS } from '../../lib/catalog';

export default function CatalogItem({ item }) {
  return (
    <>
      <h1>{item.title}</h1>
      <p>цена (static): {item.price}</p>
      <p>data: getStaticProps + paths fallback:false</p>
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: STATIC_ITEMS.map((i) => ({ params: { id: i.id } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const item = STATIC_ITEMS.find((i) => i.id === params.id);
  if (!item) return { notFound: true };
  return { props: { item } };
}