import { useState } from "react";

export default function PlanForm({ plan, kaydet, vazgec }) {
  // plan varsa onun bilgileriyle, yoksa boş başla
  const [baslik, setBaslik] = useState(plan ? plan.baslik : "");
  const [tarih, setTarih] = useState(plan ? plan.tarih : "");
  const [durum, setDurum] = useState(plan ? plan.durum : "Fikir");

  function gonder(e) {
    e.preventDefault(); // sayfanın yenilenmesini engeller
    kaydet(baslik, tarih, durum);

    // formu temizle
    setBaslik("");
    setTarih("");
    setDurum("Fikir");
  }

  const kutu = "mt-1 h-11 w-full rounded border border-slate-500 bg-white px-3";

  return (
    <form onSubmit={gonder} className="mb-8 grid gap-4 rounded-lg bg-white p-5 sm:grid-cols-2">
      <label className="sm:col-span-2">
        Özel gün
        <input
          type="text"
          required
          placeholder="Örnek: Dünya Disleksi Günü"
          value={baslik}
          onChange={(e) => setBaslik(e.target.value)}
          className={kutu}
        />
      </label>

      <label>
        Tarih
        <input
          type="date"
          required
          value={tarih}
          onChange={(e) => setTarih(e.target.value)}
          className={kutu}
        />
      </label>

      <label>
        Durum
        <select value={durum} onChange={(e) => setDurum(e.target.value)} className={kutu}>
          <option>Fikir</option>
          <option>Hazırlanıyor</option>
          <option>Paylaşıldı</option>
        </select>
      </label>

      <div className="flex gap-2 sm:col-span-2">
        <button className="rounded bg-blue-900 px-5 py-2.5 text-white hover:bg-blue-800">
          {plan ? "Güncelle" : "Ekle"}
        </button>
        {plan && (
          <button type="button" onClick={vazgec} className="rounded px-4 py-2.5 hover:bg-sky-100">
            Vazgeç
          </button>
        )}
      </div>
    </form>
  );
}
