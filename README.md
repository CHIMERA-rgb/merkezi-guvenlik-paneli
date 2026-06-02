# Merkezi Güvenlik Paneli (Enterprise Shield Dashboard)

Bu proje; kurumsal ölçekteki web uygulamalarının sistem sağlığını, performans gecikmelerini ve kritik hatalarını gerçek zamanlı olarak izlemek amacıyla geliştirilmiş yüksek performanslı bir yönetim panelidir.

Uygulama, simüle edilmiş bir veri akışı motoru barındırmakta olup, her 4 saniyede bir sisteme düşen canlı log sinyallerini anlık olarak yakalar, analiz eder ve optimize bir şekilde arayüze yansıtır.

##  Öne Çıkan Özellikler & Mühendislik Yaklaşımları

* **Veri Doğrulama Katmanı (Zod):** Çalışma zamanında (runtime) dışarıdan gelen tüm asenkron log verileri katı bir siber koruma şemasından (`LogSchema`) geçirilir. Hatalı veya manipüle edilmiş veriler sisteme sızamaz.
* **Akıllı Önbellekleme & State Yönetimi (TanStack Query v5):** Bellek içi önbellekleme (`cache`), akıllı `mutation` ve otomatik veri tazeleme (`invalidation`) mekanizmaları kullanılmıştır. Ağ ve sunucu yükü minimuma indirilmiştir.
* **Performans Optimizasyonu (Memoization):** Ağır metrik hesaplamaları ve dinamik filtreleme işlemleri `useMemo` kancaları ile hafızaya alınmıştır. Arayüzün gereksiz render edilmesi önlenerek CPU yükü sıfıra indirilmiştir.
* **Gerçek Zamanlı Simülasyon:** `useEffect` zamanlayıcı mekanizması ile kurulan polling yapısı sayesinde, manuel müdahaleye gerek kalmadan canlı bir veritabanı akışı taklit edilir.

##  Kullanılan Teknolojiler

* **Frontend:** React 19, TypeScript
* **Derleyici & Araçlar:** Vite
* **Doğrulama (Validation):** Zod
* **Veri Yönetimi:** TanStack Query (React Query v5)
* **Stil (Styling):** Tailwind CSS v4 (Modern CSS tabanlı mimari)

##  Kurulum ve Çalıştırma

Projeyi yerelde çalıştırmak için aşağıdaki adımları takip edebilirsiniz:

1. Projeyi bilgisayarınıza indirin veya klonlayın.
2. Gerekli bağımlılıkları yükleyin:
   ```bash
   npm install
3. Uygulamayı geliştirici modunda ayağa kaldırın:
   ```bash
    npm install