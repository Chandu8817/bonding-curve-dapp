import { useParams } from "react-router-dom";

export default function TokenDetail() {
  const { id } = useParams();

  const token = {
    id,
    name: "Token A",
    price: "0.05 ETH",
    description: "This is a demo token.",
  };

  const handleBuy = () => {
    console.log("Buy token");
  };

  const handleSell = () => {
    console.log("Sell token");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{token.name}</h1>
      <p className="mt-2">{token.description}</p>
      <p className="mt-2 font-semibold">Price: {token.price}</p>
      <div className="flex gap-4 mt-4">
        <button
          onClick={handleBuy}
          className="bg-blue-500 px-4 py-2 text-white rounded"
        >
          Buy
        </button>
        <button
          onClick={handleSell}
          className="bg-red-500 px-4 py-2 text-white rounded"
        >
          Sell
        </button>
      </div>
    </div>
  );
}
