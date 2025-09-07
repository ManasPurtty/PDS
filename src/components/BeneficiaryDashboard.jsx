import React, { useState } from "react";

export default function BeneficiaryDashboard() {
  const [quota, setQuota] = useState({ rice: 10, wheat: 8, sugar: 5, kerosene: 3 });
  const [used, setUsed] = useState({ rice: 2, wheat: 1, sugar: 1, kerosene: 0 });
  const [shops] = useState([
    { id: 1, name: "Shop A", distance: "1 km", stock: { rice: 20, wheat: 15, sugar: 10, kerosene: 5 }, rice:20, wheat:15, sugar:10, kerosene:5 },
    { id: 2, name: "Shop B", distance: "2 km", stock: { rice: 15, wheat: 10, sugar: 8, kerosene: 4 }, rice:15, wheat:10, sugar:8, kerosene:4 },
  ]);
  const [purchase, setPurchase] = useState({ shopId: shops[0].id, product: "rice", quantity: 1 });
  const [purchaseMsg, setPurchaseMsg] = useState("");

  const handlePurchase = (e) => {
    e.preventDefault();
    setPurchaseMsg("Purchase successful!");
    setUsed({ ...used, [purchase.product]: used[purchase.product] + Number(purchase.quantity) });
    setPurchase({ ...purchase, quantity: 1 });
  };

  const percentUsed = Math.round(
    ((used.rice + used.wheat + used.sugar + used.kerosene) /
      (quota.rice + quota.wheat + quota.sugar + quota.kerosene)) *
      100
  );

  const shopStock = shops[0].stock;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-100 via-green-50 to-blue-200 text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-300 to-green-200 shadow-lg p-6 rounded-r-3xl text-gray-900">
        <h2 className="text-2xl font-extrabold mb-8 tracking-wide drop-shadow">Beneficiary</h2>
        <ul className="space-y-6">
          <li className="font-semibold bg-blue-200/80 rounded-lg px-4 py-2 shadow text-gray-900">Dashboard</li>
          <li className="hover:text-gray-800 cursor-pointer">My Quota</li>
          <li className="hover:text-gray-800 cursor-pointer">Nearby Shops</li>
          <li className="hover:text-gray-800 cursor-pointer">Settings</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight drop-shadow">My Ration Dashboard</h1>
          <p className="text-green-700 font-semibold bg-green-100 px-4 py-1 rounded-full shadow">{new Date().toDateString()}</p>
        </header>

        {/* Quota Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {Object.keys(quota).map((item, idx) => (
            <div key={idx} className={`p-6 shadow-lg rounded-2xl text-center bg-gradient-to-br ${item==="rice"?"from-blue-200 to-blue-50":item==="wheat"?"from-green-200 to-green-50":item==="sugar"?"from-pink-200 to-pink-50":"from-gray-200 to-gray-50"}`}>
              <h3 className="font-bold text-lg mb-2">{item.charAt(0).toUpperCase() + item.slice(1)}</h3>
              <p className="text-xl font-semibold">{used[item]} / {quota[item]} {item==="kerosene"?"L":"kg"}</p>
            </div>
          ))}
        </div>

        {/* Quota Progress */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 tracking-wide">Monthly Quota Used</h2>
          <div className="w-full bg-gray-200 rounded-full h-6 mb-2">
            <div
              className="bg-gradient-to-r from-blue-600 to-green-500 h-6 rounded-full flex items-center justify-end pr-4 text-white font-bold text-sm shadow"
              style={{ width: `${percentUsed}%` }}
            >
              {percentUsed}%
            </div>
          </div>
          <p className="text-gray-700">You have used {percentUsed}% of your monthly quota.</p>
        </div>

        {/* Shop Stock & Purchase */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 tracking-wide">Current Shop Stock</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {Object.keys(shopStock).map((item, idx) => (
              <div key={idx} className={`p-4 shadow rounded-2xl text-center bg-gradient-to-br ${item==="rice"?"from-blue-100 to-blue-50":item==="wheat"?"from-green-100 to-green-50":item==="sugar"?"from-pink-100 to-pink-50":"from-gray-100 to-gray-50"}`}>
                <h3 className="font-bold text-lg mb-2">{item.charAt(0).toUpperCase() + item.slice(1)}</h3>
                <p className="text-xl font-semibold">{shopStock[item]} {item==="kerosene"?"L":"kg"}</p>
              </div>
            ))}
          </div>

          {/* Purchase Form */}
          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-xl mx-auto mt-8 text-gray-900">
            <h3 className="text-lg font-bold mb-4">Purchase Ration</h3>
            {purchaseMsg && <div className={`mb-4 text-center font-semibold ${purchaseMsg.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>{purchaseMsg}</div>}
            <form onSubmit={handlePurchase} className="flex flex-col md:flex-row gap-4 items-center justify-center">
              <select
                className="border-2 border-blue-300 rounded-lg px-4 py-2 focus:border-blue-600 outline-none text-gray-900"
                value={purchase.shopId}
                onChange={e => setPurchase({ ...purchase, shopId: e.target.value })}
              >
                {shops.map(shop => (
                  <option key={shop.id} value={shop.id}>{shop.name}</option>
                ))}
              </select>
              <select
                className="border-2 border-green-300 rounded-lg px-4 py-2 focus:border-green-600 outline-none text-gray-900"
                value={purchase.product}
                onChange={e => setPurchase({ ...purchase, product: e.target.value })}
              >
                <option value="rice">Rice</option>
                <option value="wheat">Wheat</option>
                <option value="sugar">Sugar</option>
                <option value="kerosene">Kerosene</option>
              </select>
              <input
                type="number"
                min={1}
                className="border-2 border-pink-300 rounded-lg px-4 py-2 focus:border-pink-600 outline-none w-24 text-gray-900"
                value={purchase.quantity}
                onChange={e => setPurchase({ ...purchase, quantity: e.target.value })}
              />
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-xl font-bold shadow hover:from-blue-700 hover:to-green-600 transition"
              >
                Purchase
              </button>
            </form>
          </div>
        </div>

        {/* Nearby Shops */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 tracking-wide">Nearby Shops</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {shops.map(shop => (
              <div key={shop.id} className="p-6 bg-white rounded-2xl shadow-lg text-gray-900">
                <h3 className="font-bold text-lg mb-2">{shop.name} <span className="text-sm text-gray-500">({shop.distance})</span></h3>
                <div className="flex flex-wrap gap-4 text-sm">
                  {Object.keys(shop).filter(k => ["rice","wheat","sugar","kerosene"].includes(k)).map(item => (
                    <span key={item} className={`px-3 py-1 rounded-full font-semibold text-sm ${item==="rice"?"bg-blue-100 text-blue-700":item==="wheat"?"bg-green-100 text-green-700":item==="sugar"?"bg-pink-100 text-pink-700":"bg-gray-100 text-gray-700"}`}>
                      {item.charAt(0).toUpperCase() + item.slice(1)}: {shop[item]}{item==="kerosene"?"L":"kg"}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
