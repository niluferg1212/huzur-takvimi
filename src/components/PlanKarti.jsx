export default function PlanKarti({ plan, duzenle, sil }) {
  const { baslik, tarih, durum } = plan;
  const [yil, ay, gun] = tarih.split("-"); // "2027-04-02" => "2027", "04", "02"

  return (
    <li className="flex flex-wrap items-center gap-4 rounded-lg bg-white p-4">
      <div className="w-20 overflow-hidden rounded border border-slate-300 text-center">
        <p className="bg-red-700 text-sm text-white">
          {ay}.{yil}
        </p>
        <p className="py-1 text-3xl font-bold">{gun}</p>
      </div>

      <div className="min-w-0 flex-1 basis-40">
        <h2 className="text-lg font-semibold break-words">{baslik}</h2>
        <p className={durum === "Paylaşıldı" ? "text-green-700" : "text-slate-600"}>{durum}</p>
      </div>

      <div>
        <button onClick={duzenle} className="rounded px-3 py-2 hover:bg-sky-100">
          Düzenle
        </button>
        <button onClick={sil} className="rounded px-3 py-2 text-red-700 hover:bg-red-50">
          Sil
        </button>
      </div>
    </li>
  );
}
