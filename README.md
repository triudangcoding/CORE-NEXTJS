# Next Learning Core

Hướng dẫn sử dụng core để code theo chuẩn, tránh “spread lung tung”.

## Công nghệ
- Next.js App Router, TypeScript, Tailwind v4, shadcn/ui (sonner cho toast)
- Yarn 4 (Corepack), ESLint Flat Config, Prettier + tailwind plugin

## Cấu trúc thư mục
- `src/app/` — Route layer (server/client), global layout/providers
- `src/components/ui/` — shadcn/ui (UI primitives)
- `src/shared/`
  - `feedback/` — `toast.ts` (wrapper toast)
  - `errors/` — `adapter.ts` (chuẩn hoá lỗi Axios/Zod)
- `src/modules/<feature>/`
  - `api/` — logic gọi HTTP cho module
  - `types/` — kiểu dữ liệu của module
  - `schema/` — zod schema/validation
  - `ui/` — components UI của module
- `src/lib/` — core libs tối giản dùng chung toàn dự án:
  - `env.ts` — validate biến môi trường (BASE_URL, TIMEOUT, LOGGING)
  - `http.ts` — axios instance (baseURL, timeout, error toast)
  - `api-config.ts` — `API.BASE_URL`, `API.PREFIX`, `apiUrl()`, `joinPath()`
  - `utils.ts` — tiện ích nhỏ (ví dụ `cn`)

## Quy ước code
- Route của từng module đặt ở `src/app/(modules)/<feature>/` với `layout.tsx`, `page.tsx`.
- API gọi qua `http` và ghép URL bằng `apiUrl(API.PREFIX.XXX, '/path')`.
- Toast gọi qua `src/shared/feedback/toast.ts` để đồng nhất giao diện.
- Validation dùng `zod` trong `schema/`, map lỗi bằng `shared/errors/adapter`.
- UI module giữ trong `src/modules/<feature>/ui/` để dễ tái sử dụng.

## API config
- File: `src/lib/api-config.ts`
- Ví dụ:
```ts
import { http } from "@/lib/http";
import { API, apiUrl } from "@/lib/api-config";

await http.get(apiUrl(API.PREFIX.USERS, "/123"));
```

## Toast
- Toaster đã mount tại `src/app/providers.tsx`.
- Dùng wrapper:
```ts
import { toast } from "@/shared/feedback/toast";
toast.success("Lưu thành công");
toast.error("Có lỗi xảy ra", "Chi tiết");
```

## Quy tắc lint/format (chống “sprawl”)
- ESLint (flat) với rule:
  - Sắp xếp import: `simple-import-sort`
  - Bắt unused imports/vars: `unused-imports`
  - Quy tắc import cơ bản: `eslint-plugin-import`
- Prettier + `prettier-plugin-tailwindcss` để sắp xếp class Tailwind.

Scripts tiện ích:
```bash
yarn format         # Prettier toàn repo
yarn lint           # ESLint check
yarn lint:fix       # ESLint fix
```

## Lưu ý khi mở rộng module
- Tạo module mới: `src/modules/<feature>/{api,types,schema,ui}`
- Route tương ứng: `src/app/(modules)/<feature>/{layout.tsx,page.tsx}`
- Thêm prefix mới trong `API.PREFIX` nếu cần.

## Env
```bash
NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com
NEXT_PUBLIC_API_TIMEOUT=20000
NEXT_PUBLIC_ENABLE_API_LOGGING=false
```

## Chạy dự án
```bash
yarn dev
```
