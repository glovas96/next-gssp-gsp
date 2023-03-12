import { getLivePrice } from '../../lib/catalog';

export default function LiveItem({ id, price, at }) {
  return (
    <>
      <h1>live {id}</h1>
      <p>цена: {price}</p>
      <p>сервер: {at}</p>
      <p>обнови страницу — GSSP даёт новое значение</p>
    </>
  );
}

export async function getServerSideProps({ params }) {
  return {
    props: {
      id: params.id,
      price: getLivePrice(params.id),
      at: new Date().toISOString(),
    },
  };
}