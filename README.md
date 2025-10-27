# DataTable Komponenti

## 📊 İki Farklı Table Tipi

Bu proje **iki farklı data table yaklaşımı** sunar:

### 🔵 Server-Side Table (`DataTableServer`)
- **Nasıl çalışır:** Her sayfa değişikliği, sıralama veya filtreleme için backend'e API isteği gönderir
- **Veri akışı:** Backend her seferinde sadece o sayfadaki kayıtları döner (ör: sayfa 1, 10 kayıt)

### 🟢 Client-Side Table (`DataTableClient`)
- **Nasıl çalışır:** İlk yüklemede tüm veriyi çeker, sonra tarayıcıda filtreleme/sıralama yapar
- **Veri akışı:** Backend tüm kayıtları bir kerede döner, TanStack Table client'ta işler

---

## 🚀 Hızlı Başlangıç

Bu DataTable component'ini kendi projenize entegre etmek için aşağıdaki adımları takip edin.

## 📦 NPM Paketleri

### Adım 1: İlgili ana paketlerin yüklenmesi

Önce Tanstack Table, Tanstack Query ve Lucide-react (ikon) paketlerin yüklü olması gerekiyor:

```bash
npm install @tanstack/react-table @tanstack/react-query lucide-react
```

### Adım 2: shadcn/ui Componentlerini Ekleyin

Bu DataTable shadcn/ui component'lerini kullanır. Aşağıdaki component'leri ekleyin:

```bash
npx shadcn@latest add table button input checkbox drawer dropdown-menu
```

### Adım 3: useDebounceValue Hook'unu Ekleyin

`src/hooks/use-debounce-value.ts` dosyasından alabilirsiniz veya aşağıdaki gibi yükleyin:

```bash
npx shadcn@latest add https://www.shadcn.io/registry/use-debounce-value.json
```

## 📥 Projeye Ekleme Adımları

### Adım 1: Component Dosyalarını Kopyalayın

Aşağıdaki dosyaları projenize kopyalayın:

```
src/components/data-table/
├── data-table-server.tsx       ← Ana server component
├── data-table-client.tsx       ← Ana client component
├── data-table-view.tsx         ← Ortak UI component
├── use-data-table-reducer.ts   ← State management hook
├── types.ts                    ← Type tanımları
├── index.ts                    ← Export dosyası
├── loading-overlay.tsx         ← Loading UI
├── filter-row.tsx              ← Filter satırı
├── pagination-controls.tsx     ← Pagination UI
```

### Adım 2: TanStack Query Provider Ekleyin

`app/layout.tsx` veya `_app.tsx` dosyanıza:

```tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export default function RootLayout({ children }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 dakika
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

### Adım 3: API Route Oluşturun

Veri çekmek için API endpoint'e ihtiyacınız var. Bu repo'daki örnek:
- 📁 `src/app/api/employees/server/route.ts` - Server-side table endpoint örneği
- 📁 `src/app/api/employees/client/route.ts` - Client-side table endpoint örneği

### Adım 6: TanStack Query Hook Oluşturun

API'nizi çağırmak için TanStack Query hook'u oluşturun. Bu repo'daki örnek:
- 📁 `src/pages/employees/use-get-paginated-employees.ts` - Server-side table örneği
- 📁 `src/pages/employees/use-get-all-employees.ts` - Client-side table örneği

## ✅ Kurulum Tamamlandı!

Artık component'i kullanabilirsiniz:

```tsx
import { DataTableServer, useDataTableReducer } from '@/components/data-table';
import { useGetYourData } from './hooks/useGetYourData';

export default function MyPage() {
  const { state, dispatch, debouncedFilters } = useDataTableReducer({
    defaultPageSize: 10
  });

  const { data, isFetching } = useGetYourData({
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,
    filters: debouncedFilters,
  });

  return (
    <DataTableServer
      columns={columns}
      data={data}
      isLoading={isFetching}
      config={config}
      state={state}
      dispatch={dispatch}
    />
  );
}
```

---

## 📁 Mimari Yapı

```
data-table/
├── data-table-server.tsx     ← Server-side table (Manuel TanStack)
├── data-table-client.tsx     ← Client-side table (Otomatik TanStack)
├── data-table-view.tsx       ← Ortak UI (Her ikisi de bunu kullanır)
├── use-data-table-reducer.ts ← State management (Server için)
├── types.ts                  ← Tüm type tanımları
└── index.ts                  ← Export merkezi
```

## 🎯 Ana Konsept

### 1. **DataTableView** (Saf UI Component)
- Sadece render eder, state tutmaz
- Props olarak her şeyi alır
- **Avantaj:** Style değişikliği tek yerden yapılır

### 2. **DataTableServer** (Server-Side Logic)
- TanStack Table'ı **MANUAL** mode'da kullanır
- Her değişiklikte API'ye istek atar
- `useDataTableReducer` ile state yönetimi

### 3. **DataTableClient** (Client-Side Logic)
- TanStack Table'ı **AUTOMATIC** mode'da kullanır
- Tüm data memory'de, API'ye tek istek atar
- Local state ile (tanstack table'ın iç dinamiği ile) filtering/sorting/pagination

## 🔄 Data Flow

### Server-Side:
```
User Action → Dispatch → Reducer → State Change → API Call → New Data → Re-render
```

### Client-Side:
```
User Action → setState → TanStack Table Hesaplar → Re-render (API yok)
```

## 📝 Örnek Kullanım

### Server-Side Kullanım

Server-side pagination örneği:
- 📁 `src/pages/employees/employees-server.tsx`

### Client-Side Kullanım

Client-side pagination örneği:
- 📁 `src/pages/employees/employees-client.tsx`


### Filter Drawer ile Kullanım (Opsiyonel)

Filter Drawer entegrasyonu için:
- 📁 `src/pages/employees/filter-drawer.tsx` - FilterDrawer kullanım örneği

---
