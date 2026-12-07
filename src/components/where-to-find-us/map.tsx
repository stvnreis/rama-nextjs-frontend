// CID do estabelecimento "Ramá Business" no Google Maps
// (https://maps.app.goo.gl/kK6ogZrMhQBk94jU7)
const RAMA_PLACE_CID = '6328302911571116098';

export const Map = () => {
  return (
    <iframe
      title="Localização Ramá Business"
      src={`https://maps.google.com/maps?cid=${RAMA_PLACE_CID}&output=embed&hl=pt-BR`}
      className="h-full w-full border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
};
