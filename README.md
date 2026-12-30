# Sinh Học 12 Hub — Kiến Thức & Luyện Thi (CT GDPT 2018)

Website học tập và luyện thi **Sinh học 12** (ôn thi Tốt nghiệp THPT & Đánh giá năng lực), chạy thuần **HTML/CSS/JS** (không cần Node.js hay build bước trung gian), lưu tiến độ tự động trên trình duyệt bằng `localStorage`.

---

## 1. Giới thiệu nhanh tính năng

- **Lý thuyết & Flashcard (5 chuyên đề · 24 bài học · 51 flashcard):**
  - Mục lục gập/mở theo chuyên đề (hỗ trợ ngăn kéo trên điện thoại).
  - Tìm kiếm từ khóa tức thì kèm tô sáng kết quả.
  - Tóm tắt ngắn gọn, bảng so sánh trực quan, công thức giải nhanh, hộp **Lưu ý GK1**.
  - Chế độ **Thẻ ghi nhớ (Flashcard)** lật thẻ bằng chuột hoặc phím `Space`, `←`, `→` và đánh dấu *Đã nhớ / Cần ôn lại*.
- **Ôn thi (tách riêng khỏi Lý thuyết — bám sát thư mục `đặc tả/`):**
  - Gồm 2 phần con độc lập: **Lý thuyết theo đặc tả** (ma trận 13 yêu cầu cần đạt có tích chọn tiến độ, 5 mạch lý thuyết, công thức, bảng so sánh *Thi tập trung vs Tại lớp*) và **Bài tập theo đặc tả (21 câu)** lọc theo đề & dạng câu (`P.I` / `P.II` / `P.III`), chấm điểm ngay thang 10.
- **Luyện tập & Thi thử (2.226 câu hỏi):**
  - Gồm `1.391` câu trắc nghiệm 4 lựa chọn, `410` câu Đúng/Sai (4 ý) và `425` câu Trả lời ngắn (`96,9%` có lời giải chi tiết).
  - Lọc theo Chuyên đề, Bài học, Dạng câu hỏi, Mức độ (`Nhận biết` / `Thông hiểu` / `Vận dụng`), câu gắn sao (`★`) và câu OCR cần rà soát (`needs_review`).
  - Hỗ trợ kiểm tra từng câu, đồng hồ đếm ngược tùy chọn, chấm điểm chuẩn thi TN THPT 2025+ (quy đổi thang 10), nút **Làm lại câu sai**, và **Xuất & tải trực tiếp file `.pdf` khổ A4 về máy** (chỉ đề, kèm bảng đáp án hoặc kèm lời giải chi tiết — đóng gói sẵn `html2canvas` + `jsPDF` trong `vendor/`, chạy 100% offline, không mở hộp thoại in).
- **Công thức & Máy tính nhanh:** Tính tự động các chỉ số **DNA / Đột biến điểm** (`N`, `L`, `C`, `H`, `A/T/G/C`, phosphodiester, `aa`, sau `k` lần tái bản) và **Hardy–Weinberg / Tự thụ phấn**.
- **Tiến độ & Nguồn tài liệu:** Lưu tiến độ bài học, câu gắn sao và lịch sử làm bài trong `localStorage`; bảng tra cứu minh bạch trạng thái các tài liệu nguồn (`data/sources.json`).
- **Giao diện:** Tông xanh lục – xanh ngọc dịu mắt, hỗ trợ **Sáng / Tối**, hiển thị tốt trên cả máy tính và điện thoại.

### Cấu trúc thư mục xuất bản (public)

```text
├── index.html                   # Trang chính (chạy trực tiếp bằng đường dẫn tương đối ./)
├── sinh-hoc-12-standalone.html  # Bản gộp 1 tệp duy nhất để mở trực tiếp trên Android/Zalo/Drive (content://)
├── styles.css                   # Giao diện Sáng / Tối & responsive desktop/mobile
├── app.js                       # Logic học tập, thi thử, chấm điểm, máy tính, localStorage
├── .gitignore                   # Chặn tải tài liệu gốc riêng tư & file tạm lên mạng
├── README.md                    # Tài liệu hướng dẫn này
├── vendor/                      # Thư viện xuất PDF offline (html2canvas + jsPDF)
└── data/
    ├── topics.js                # Lý thuyết, công thức, bảng so sánh, flashcard & lưu ý GK1
    ├── questions.js             # Ngân hàng 2.226 câu hỏi (MCQ, Đúng/Sai, Trả lời ngắn)
    ├── sources.json             # Hồ sơ nguồn dữ liệu (chỉ chứa đường dẫn tương đối)
    └── sources.js               # Bản sao của sources.json để chạy offline không lỗi CORS
```

---

## 2. Cách chạy trực tiếp trên máy tính & điện thoại

- **Trên máy tính:** Nhấn đúp mở tệp `index.html` bằng Chrome / Edge / Firefox (mọi tệp đều dùng đường dẫn tương đối `./`, hoạt động offline hoàn toàn).
- **Trên điện thoại Android (mở qua Zalo / Drive / Trình quản lý tệp `content://`):** Mở tệp **`sinh-hoc-12-standalone.html`** (đã gộp sẵn toàn bộ CSS, JS và 2.205 câu hỏi trong 1 tệp duy nhất ~3 MB, không bị chặn tệp phụ).
- **Chạy qua máy chủ cục bộ (nếu có Python 3):**
  ```powershell
  python -m http.server 8000
  ```
  Sau đó truy cập `http://localhost:8000`.

---

## 3. Cách tự thêm bài học hoặc câu hỏi mới

### Thêm bài học mới trong `data/topics.js`
Mở `data/topics.js`, tìm chuyên đề phù hợp (`mol`, `chr`, `app`, `pop`, `evo`) trong mảng `window.BIO_TOPICS` và thêm một object vào mảng `lessons`:

```js
{
  id: 'b27',
  title: 'Bài 27: Tên bài học mới',
  summary: 'Tóm tắt 1 câu nội dung chính.',
  keywords: ['từ khóa 1', 'từ khóa 2'],
  bullets: [
    '<strong>Ý chính:</strong> Nội dung ngắn gọn (có thể dùng <sub>, <sup>, <i>, <code>).'
  ],
  formulas: [
    { label: 'Tên công thức', expr: 'H = 2A + 3G', note: 'Ghi chú đơn vị / lưu ý' }
  ],
  tables: [], // tùy chọn: [{ caption, headers: [...], rows: [[...]] }]
  flashcards: [
    { q: 'Câu hỏi mặt trước?', a: 'Đáp án mặt sau.' }
  ]
}
```

### Thêm câu hỏi mới trong `data/questions.js`
Mở `data/questions.js` và thêm object mới vào cuối mảng `window.BIO_QUESTIONS` (giữ `id` không trùng lặp):

```js
// 1) Trắc nghiệm 4 lựa chọn (mcq)
{
  id: "custom-mcq-1",
  topic: "mol", // mol | chr | app | pop | evo
  lessonId: "b1",
  lessonTitle: "Bài 1: DNA và sự tái bản DNA",
  type: "mcq",
  difficulty: "remember", // remember | understand | apply
  prompt: "Nội dung câu hỏi...",
  options: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
  answer: 0, // 0=A, 1=B, 2=C, 3=D
  explanation: "Lời giải chi tiết...",
  source: "Tự biên soạn",
  sourceNum: 1,
  hasImage: false,
  needs_review: false
}

// 2) Trắc nghiệm Đúng / Sai (tf)
{
  id: "custom-tf-1",
  topic: "mol",
  lessonId: "b3",
  lessonTitle: "Bài 3: Điều hòa biểu hiện gene",
  type: "tf",
  difficulty: "understand",
  prompt: "Khi nói về operon lac ở vi khuẩn E. coli...",
  statements: [
    { key: "a", text: "Mệnh đề a...", answer: true },
    { key: "b", text: "Mệnh đề b...", answer: false },
    { key: "c", text: "Mệnh đề c...", answer: true },
    { key: "d", text: "Mệnh đề d...", answer: false }
  ],
  explanation: "Giải thích từng ý a, b, c, d...",
  source: "Tự biên soạn",
  sourceNum: 1,
  hasImage: false,
  needs_review: false
}

// 3) Trắc nghiệm Trả lời ngắn (sa)
{
  id: "custom-sa-1",
  topic: "pop",
  lessonId: "b13",
  lessonTitle: "Bài 13: Di truyền học quần thể",
  type: "sa",
  difficulty: "apply",
  prompt: "Một quần thể cân bằng có tần số a = 0,4. Tỉ lệ kiểu gene Aa là?",
  answer: "0,48",
  explanation: "p = 0,6 → 2pq = 2 × 0,6 × 0,4 = 0,48.",
  source: "Tự biên soạn",
  sourceNum: 1,
  hasImage: false,
  needs_review: false
}
```

---

## 4. Cách đưa web lên mạng (GitHub Pages hoặc Vercel)

> [!IMPORTANT]
> Tệp `.gitignore` đã tự động loại trừ các thư mục tài liệu gốc (`file sách.pdf`, `bài tập thực hành/`, `bài tập vận dụng/`) để đảm bảo gọn nhẹ và không phát tán tài liệu gốc riêng tư. Nếu bạn **kéo thả thủ công** lên Vercel/Netlify, chỉ chọn 6 mục: `index.html`, `styles.css`, `app.js`, `README.md`, `.gitignore` và thư mục `data/`.

### Cách A — GitHub Pages (miễn phí, có link dạng `https://<ten-ban>.github.io/<ten-repo>/`)
1. Tạo một repository mới trên GitHub (ví dụ: `sinh-hoc-12-hub`).
2. Chạy trong PowerShell tại thư mục dự án (cần cài **Git** trước nếu máy chưa có):
   ```powershell
   git init
   git add .
   git status   # kiểm tra đảm bảo KHÔNG thấy file sách.pdf / bài tập thực hành / bài tập vận dụng
   git commit -m "Initial release: Sinh Hoc 12 Hub"
   git branch -M main
   git remote add origin https://github.com/<TEN-USER>/sinh-hoc-12-hub.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → nhấn **Save**.
4. Chờ 1–2 phút sẽ có link chia sẻ trực tiếp.

### Cách B — Vercel (nhanh, tự động có HTTPS)
1. Đăng nhập `https://vercel.com` bằng tài khoản GitHub.
2. Nhấn **Add New → Project** → chọn repository `sinh-hoc-12-hub`.
3. Giữ nguyên **Framework Preset:** `Other` (không cần lệnh build) → nhấn **Deploy**.
4. *(Tùy chọn)* Dùng CLI: cài Node.js & Vercel CLI rồi chạy `npx vercel --prod` (nhớ tạo `.vercelignore` giống `.gitignore` nếu deploy trực tiếp không qua Git).

---

*Lưu ý: Trên bản chia sẻ công khai (không kèm thư mục ảnh gốc `bài tập vận dụng/`), khi bấm **Xem ảnh gốc** ở các câu OCR, web sẽ tự động hiển thị thông báo lịch sự thay vì biểu tượng ảnh lỗi.*
