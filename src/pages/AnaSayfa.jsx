import { useEffect, useState } from "react";
import PlanForm from "../components/PlanForm";
import PlanKarti from "../components/PlanKarti";

// Sayfa açılınca kayıtlı planları okur, kayıt yoksa boş liste verir
function planlariOku() {
  const kayitli = localStorage.getItem("planlar");
  return kayitli ? JSON.parse(kayitli) : [];
}

export default function AnaSayfa() {
  const [planlar, setPlanlar] = useState(planlariOku);
  const [duzenlenen, setDuzenlenen] = useState(null); // düzenlenen plan, yoksa null

  // planlar her değiştiğinde tarayıcıya kaydet
  useEffect(() => {
    localStorage.setItem("planlar", JSON.stringify(planlar));
  }, [planlar]);

  // EKLE
  function ekle(baslik, tarih, durum) {
    const yeniPlan = { id: Date.now(), baslik, tarih, durum };
    setPlanlar([...planlar, yeniPlan]);
  }

  // GÜNCELLE
  function guncelle(baslik, tarih, durum) {
    const yeniListe = planlar.map((plan) =>
      plan.id === duzenlenen.id ? { id: plan.id, baslik, tarih, durum } : plan
    );
    setPlanlar(yeniListe);
    setDuzenlenen(null);
  }

  // SİL
  function sil(id) {
    setPlanlar(planlar.filter((plan) => plan.id !== id));
    setDuzenlenen(null);
  }

  return (
    <div className="min-h-screen bg-sky-100 px-4 py-10 text-slate-800">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6 flex items-center justify-between gap-4">
          <img src="/isitme-logo.PNG" alt="İsitme Logo" className="h-16 w-auto" />
          <div className="text-center">
            <h1 className="text-2xl font-bold sm:text-4xl">Huzur Takvimi</h1>
            <p className="mt-1 text-slate-600">Özel günler için paylaşım planı</p>
          </div>
        <img src="/disleksi-logo.PNG" alt="Disleksi Logo" className="h-16 w-auto" />
        </header>

        {/* key değişince form yeniden oluşur ve seçilen planın bilgileri gelir */}
        <PlanForm
          key={duzenlenen ? duzenlenen.id : "yeni"}
          plan={duzenlenen}
          kaydet={duzenlenen ? guncelle : ekle}
          vazgec={() => setDuzenlenen(null)}
        />

        {/* LİSTELE */}
        <main>
          {planlar.length === 0 && <p>Henüz plan yok. Yukarıdan ilk planını ekle.</p>}

          <ul className="grid gap-3">
            {planlar.map((plan) => (
              <PlanKarti
                key={plan.id}
                plan={plan}
                duzenle={() => setDuzenlenen(plan)}
                sil={() => sil(plan.id)}
              />
            ))}
          </ul>
        </main>

        <footer className="mt-10 text-sm text-slate-600">
          Eğitim projesidir, kurumun resmî sitesi değildir.
          <p>Bu site Nİlüfer Göriş tarafından oluşturulmuştur.</p>
        </footer>
      </div>
    </div>
  );
}
