// Dữ liệu lý thuyết, công thức tính nhanh, bảng so sánh, flashcard và lưu ý ôn thi GK1
// Chuẩn CT GDPT 2018 — Sinh học 12 (tổng hợp từ tài liệu local + đối chiếu SGK Kết nối tri thức)

window.BIO_TOPICS = [
  {
    id: 'mol',
    title: 'Di truyền phân tử',
    subtitle: 'DNA, phiên mã, dịch mã, điều hòa gene & đột biến gene',
    icon: 'dna',
    badge: 'Chuyên đề 1',
    color: '#0f766e',
    lessons: [
      {
        id: 'b1',
        title: 'Bài 1: DNA và sự tái bản DNA',
        summary: 'Cấu tạo hóa học, cấu trúc không gian xoắn kép của DNA và cơ chế tái bản theo nguyên tắc bổ sung, bán bảo toàn.',
        keywords: ['DNA', 'nucleotide', 'hydrogen', 'tái bản', 'Okazaki', 'DNA polymerase', 'helicase', 'ligase', 'NTBS', 'bán bảo toàn'],
        bullets: [
          '<strong>Cấu tạo đa phân:</strong> DNA gồm 4 loại đơn phân nucleotide là A (adenine), T (thymine), G (guanine), C (cytosine). Trong đó A, G có kích thước lớn (purine); T, C có kích thước nhỏ (pyrimidine).',
          '<strong>Cấu trúc xoắn kép:</strong> Gồm 2 mạch polynucleotide xoắn đều, chạy song song ngược chiều (3’→5’ và 5’→3’). Liên kết giữa các nu trên cùng mạch là <strong>phosphodiester</strong> bền vững; giữa 2 mạch là <strong>liên kết hydrogen</strong> yếu (A–T: 2 LK, G–C: 3 LK).',
          '<strong>Nguyên tắc bổ sung (NTBS):</strong> A<sub>1</sub> = T<sub>2</sub>, T<sub>1</sub> = A<sub>2</sub>, G<sub>1</sub> = C<sub>2</sub>, C<sub>1</sub> = G<sub>2</sub> ⇒ Toàn phân tử: A = T, G = C, A + G = T + C = N/2.',
          '<strong>Hệ enzyme tái bản:</strong> <em>Helicase</em> (tháo xoắn, cắt LK H), <em>RNA primase</em> (tổng hợp đoạn mồi RNA), <em>DNA polymerase</em> (tổng hợp mạch mới theo chiều 5’→3’), <em>DNA ligase</em> (nối các đoạn Okazaki ở mạch gián đoạn).',
          '<strong>Nguyên tắc tái bản:</strong> Nguyên tắc bổ sung (A–T, G–C) và nguyên tắc bán bảo toàn (mỗi DNA con có 1 mạch cũ, 1 mạch mới).'
        ],
        formulas: [
          { label: 'Tổng số nucleotide (N)', expr: 'N = 2A + 2G = (2L) / 3,4', note: 'L tính theo Å (1 nm = 10 Å; 1 µm = 10⁴ Å)' },
          { label: 'Chiều dài DNA (L)', expr: 'L = (N / 2) × 3,4 Å = (N / 2) × 0,34 nm', note: '1 chu kì xoắn có 10 cặp nu = 20 nu, dài 34 Å' },
          { label: 'Số liên kết hydrogen (H)', expr: 'H = 2A + 3G = N + G', note: 'Nhiệt độ nóng chảy T<sub>m</sub> tỉ lệ thuận với %G–C' },
          { label: 'Liên kết phosphodiester', expr: 'Giữa các nu: N − 2 | Tổng cộng: 2N − 2', note: 'Với DNA mạch kép thẳng (mạch vòng: N và 2N)' },
          { label: 'Sau k lần tái bản', expr: 'Số DNA con = 2<sup>k</sup> | N<sub>mt</sub> = N(2<sup>k</sup> − 1)', note: 'Số DNA có 2 mạch hoàn toàn mới = 2<sup>k</sup> − 2' }
        ],
        tables: [
          {
            caption: 'So sánh DNA trong nhân và DNA ngoài nhân (sinh vật nhân thực)',
            headers: ['Tiêu chí', 'DNA trong nhân', 'DNA ngoài nhân (ti thể, lục lạp)'],
            rows: [
              ['Hình dạng', 'Mạch kép, thẳng', 'Mạch kép, vòng'],
              ['Liên kết histone', 'Có (tạo nên NST)', 'Không (DNA trần)'],
              ['Số đơn vị tái bản', 'Nhiều điểm khởi đầu tái bản', 'Ít (thường 1 điểm)'],
              ['Di truyền', 'Theo quy luật NST (Mendel, LKG…)', 'Chủ yếu theo dòng mẹ']
            ]
          }
        ],
        flashcards: [
          { q: 'DNA polymerase chỉ tổng hợp mạch polynucleotide mới theo chiều nào?', a: 'Chiều <strong>5’ → 3’</strong> (do đó trượt trên mạch khuôn theo chiều 3’ → 5’).' },
          { q: 'Enzyme nào nối các đoạn Okazaki trên mạch tổng hợp gián đoạn?', a: '<strong>DNA ligase</strong> (tạo liên kết phosphodiester giữa các đoạn Okazaki sau khi thay đoạn mồi).' },
          { q: 'Một gene có 1200 cặp nu thì dài bao nhiêu Å và bao nhiêu nm?', a: 'L = 1200 × 3,4 = <strong>4080 Å = 408 nm</strong>.' },
          { q: 'Vì sao DNA giàu cặp G–C có nhiệt độ nóng chảy cao hơn DNA giàu A–T?', a: 'Vì giữa G và C có <strong>3 liên kết hydrogen</strong> (nhiều hơn 2 LK giữa A–T) nên cần nhiệt năng cao hơn để tách mạch.' }
        ]
      },
      {
        id: 'b2',
        title: 'Bài 2: Sự biểu hiện thông tin di truyền',
        summary: 'Cấu trúc gene nhân sơ & nhân thực, hệ gene, phiên mã, phiên mã ngược, mã di truyền và dịch mã tổng hợp chuỗi polypeptide.',
        keywords: ['gene', 'exon', 'intron', 'phiên mã', 'phiên mã ngược', 'dịch mã', 'mRNA', 'tRNA', 'rRNA', 'codon', 'anticodon', 'AUG', 'UAA', 'UAG', 'UGA'],
        bullets: [
          '<strong>Khái niệm gene:</strong> Là một đoạn của phân tử DNA mang thông tin quy định một sản phẩm xác định là chuỗi polypeptide hoặc phân tử RNA.',
          '<strong>3 vùng của gene cấu trúc</strong> (tính theo mạch khuôn 3’→5’): <em>Vùng điều hòa</em> (đầu 3’, chứa promoter — nơi <strong>RNA polymerase</strong> bám vào khởi động phiên mã), <em>Vùng mã hóa</em> (chứa thông tin quy định trình tự RNA/polypeptide), <em>Vùng kết thúc</em> (đầu 5’, mang tín hiệu kết thúc phiên mã).',
          '<strong>Đặc điểm mã di truyền:</strong> Mã bộ ba (64 codon: 61 mã hóa aa, 3 kết thúc <code>UAA, UAG, UGA</code>; mở đầu <code>AUG</code> — Met/fMet); tính liên tục (không chồng gối), tính phổ biến, tính đặc hiệu và tính thoái hóa (nhiều bộ ba cùng mã hóa 1 aa).',
          '<strong>Phiên mã &amp; Phiên mã ngược:</strong> Phiên mã tổng hợp RNA (mRNA, tRNA, rRNA) từ mạch khuôn DNA 3’→5’ theo NTBS (A–U, T–A, G–C, C–G). Phiên mã ngược tổng hợp cDNA từ khuôn RNA (nhờ enzyme <em>reverse transcriptase</em>, gặp ở retrovirus như HIV).',
          '<strong>Dịch mã:</strong> Diễn ra ở ribosome (tế bào chất). Tiểu phần bé gắn mRNA gần <code>AUG</code> → tRNA mang Met/fMet khớp <code>UAC</code> → tiểu phần lớn khớp vào → ribosome trượt 5’→3’ tổng hợp chuỗi polypeptide → dừng khi gặp codon kết thúc.'
        ],
        formulas: [
          { label: 'Số bộ ba / codon trên mRNA', expr: 'rN / 3 = N / 6', note: 'Tính cả bộ ba mở đầu và bộ ba kết thúc' },
          { label: 'Số amino acid của chuỗi polypeptide vừa tổng hợp', expr: 'aa = (N / 6) − 1', note: 'Trừ 1 codon kết thúc không mã hóa aa' },
          { label: 'Số amino acid của protein hoàn chỉnh', expr: 'aa<sub>hc</sub> = (N / 6) − 2', note: 'Trừ thêm 1 aa mở đầu (Met/fMet) bị cắt bỏ' },
          { label: 'Số liên kết peptide trong chuỗi hoàn chỉnh', expr: 'P = aa<sub>hc</sub> − 1 = (N / 6) − 3', note: 'Với gene không phân mảnh (nhân sơ / mRNA trưởng thành)' }
        ],
        tables: [
          {
            caption: 'So sánh gene ở sinh vật nhân sơ và sinh vật nhân thực (đã hiệu đính từ đề cương local)',
            headers: ['Tiêu chí', 'Sinh vật nhân sơ', 'Sinh vật nhân thực'],
            rows: [
              ['Vùng mã hóa', 'Liên tục (không phân mảnh, không intron)', 'Phân mảnh (các exon xen kẽ intron)'],
              ['Tổ chức gene', 'Nhiều gene liên quan chức năng có thể xếp thành operon (chung vùng điều hòa)', 'Mỗi gene có vùng điều hòa, mã hóa và kết thúc riêng'],
              ['Hoàn thiện mRNA', 'Không cắt intron, dịch mã ngay khi đang phiên mã', 'Cắt intron, nối exon, gắn mũ 5’ và đuôi poly-A rồi ra tế bào chất']
            ]
          },
          {
            caption: 'So sánh Phiên mã và Dịch mã',
            headers: ['Tiêu chí', 'Phiên mã', 'Dịch mã'],
            rows: [
              ['Vị trí', 'Nhân thực: nhân, ti thể, lục lạp. Nhân sơ: tế bào chất', 'Tế bào chất (tại ribosome)'],
              ['Mạch khuôn', 'Mạch mã gốc DNA (3’ → 5’)', 'mRNA trưởng thành (5’ → 3’)'],
              ['Enzyme chính', 'RNA polymerase', 'Hệ enzyme & ribosome (peptidyl transferase)'],
              ['Nguyên liệu', '4 loại ribonucleotide (A, U, G, C)', 'Các amino acid tự do (được hoạt hóa bởi ATP)'],
              ['Sản phẩm', 'Các phân tử RNA (mRNA, tRNA, rRNA)', 'Chuỗi polypeptide (sau đó cuộn xoắn thành protein)']
            ]
          }
        ],
        flashcards: [
          { q: 'Tại vùng điều hòa của gene, enzyme nào liên kết vào promoter để khởi động phiên mã?', a: '<strong>RNA polymerase</strong> (lưu ý tránh nhầm với DNA polymerase).' },
          { q: '3 bộ ba kết thúc trên mRNA là gì?', a: '<strong>5’UAA3’, 5’UAG3’, 5’UGA3’</strong> (không có tRNA mang anticodon tương ứng).' },
          { q: 'Một gene nhân sơ có 1500 cặp nu mã hóa chuỗi polypeptide hoàn chỉnh gồm bao nhiêu aa?', a: 'N/6 − 2 = 3000/6 − 2 = 500 − 2 = <strong>498 amino acid</strong>.' },
          { q: 'Tính thoái hóa của mã di truyền nghĩa là gì?', a: 'Nhiều bộ ba khác nhau có thể cùng mã hóa cho <strong>một loại amino acid</strong> (trừ AUG và UGG).' }
        ]
      },
      {
        id: 'b3',
        title: 'Bài 3: Điều hòa biểu hiện gene',
        summary: 'Cấu trúc và cơ chế hoạt động của operon lac ở vi khuẩn E. coli khi có và không có đường lactose.',
        keywords: ['operon lac', 'lacZ', 'lacY', 'lacA', 'lacI', 'promoter', 'operator', 'lactose', 'allolactose', 'protein ức chế'],
        bullets: [
          '<strong>Cấu trúc operon lac (ở <em>E. coli</em>):</strong> Gồm vùng điều hòa — <strong>P</strong> (promoter: nơi RNA polymerase bám vào) và <strong>O</strong> (operator: nơi protein ức chế bám vào) — cùng 3 gene cấu trúc <strong>lacZ, lacY, lacA</strong> mã hóa các enzyme chuyển hóa lactose.',
          '<strong>Gene điều hòa (lacI):</strong> <em>Không thuộc</em> operon lac nhưng nằm gần đó, thường xuyên tổng hợp protein ức chế (bất kể có hay không có lactose).',
          '<strong>Khi môi trường KHÔNG có lactose:</strong> Protein ức chế bám vào vùng vận hành (O) → cản trở RNA polymerase trượt qua → các gene <em>lacZ, lacY, lacA</em> <strong>không phiên mã</strong>.',
          '<strong>Khi môi trường CÓ lactose:</strong> Một lượng nhỏ lactose chuyển thành <em>allolactose</em> gắn vào protein ức chế → làm biến đổi cấu hình không gian → không bám được vào O → RNA polymerase trượt qua phiên mã 3 gene cấu trúc tạo ra <strong>1 phân tử mRNA chung</strong>.',
          '<strong>Ý nghĩa điều hòa:</strong> Giúp tế bào tiết kiệm năng lượng, chỉ tổng hợp sản phẩm cần thiết khi môi trường đòi hỏi; ở sinh vật nhân thực còn đảm bảo biệt hóa tế bào.'
        ],
        formulas: [
          { label: 'Số lần tái bản của các gene trong operon', expr: 'lacI = P = O = lacZ = lacY = lacA', note: 'Cùng nằm trên 1 phân tử DNA nên nhân đôi bằng nhau' },
          { label: 'Số lần phiên mã khi hoạt động bình thường', expr: 'lacZ = lacY = lacA', note: 'Do phiên mã tạo 1 phân tử mRNA đa cistron chung (≠ lacI)' }
        ],
        tables: [
          {
            caption: 'Dự đoán hoạt động operon lac khi đột biến các vùng',
            headers: ['Vị trí đột biến', 'Không có lactose', 'Có lactose', 'Giải thích nhanh'],
            rows: [
              ['Bình thường', 'Tắt (−)', 'Bật (+)', 'Hoạt động điều hòa chuẩn'],
              ['Vùng P (promoter) hỏng', 'Tắt (−)', 'Tắt (−)', 'RNA polymerase không bám được để phiên mã'],
              ['Vùng O (operator) hỏng', 'Bật (+)', 'Bật (+)', 'Protein ức chế không bám được vào O'],
              ['Gene điều hòa lacI mất chức năng', 'Bật (+)', 'Bật (+)', 'Không tạo được protein ức chế có hoạt tính']
            ]
          }
        ],
        flashcards: [
          { q: 'Thành phần nào KHÔNG thuộc cấu trúc của operon lac?', a: '<strong>Gene điều hòa (lacI)</strong> nằm ngoài operon nhưng điều khiển operon.' },
          { q: 'Trong operon lac, chất nào trực tiếp bất hoạt protein ức chế?', a: '<strong>Allolactose</strong> (đồng phân của lactose).' },
          { q: 'Nếu vùng O bị đột biến mất khả năng gắn protein ức chế thì điều gì xảy ra?', a: 'Các gene cấu trúc <em>lacZ, lacY, lacA</em> <strong>phiên mã liên tục</strong> ngay cả khi không có lactose.' }
        ]
      },
      {
        id: 'b4',
        title: 'Bài 4: Đột biến gene',
        summary: 'Phân loại đột biến điểm, tác nhân (5-BU, tia UV…), biến đổi chiều dài/số nu/liên kết H và ý nghĩa tiến hóa.',
        keywords: ['đột biến gene', 'đột biến điểm', 'thể đột biến', 'thay thế', 'mất', 'thêm', '5-BU', '5-BrU', 'tia UV', 'dịch khung'],
        bullets: [
          '<strong>Khái niệm:</strong> Đột biến gene là những biến đổi trong cấu trúc của gene (liên quan 1 hoặc vài cặp nucleotide). <em>Đột biến điểm</em> là đột biến liên quan đến 1 cặp nucleotide. <em>Thể đột biến</em> là cá thể mang gene đột biến đã biểu hiện ra kiểu hình.',
          '<strong>Kiểu gene thể đột biến</strong> (từ Lưu ý GK1): Đột biến lặn (A → a): thể đột biến là <code>aa</code>. Đột biến trội (a → A): thể đột biến là <code>AA</code> hoặc <code>Aa</code>.',
          '<strong>Tác nhân gây đột biến:</strong> Vật lí (tia UV gây dimer thymine, tia X…), hóa học (<strong>5-bromouracil / 5-BU</strong> gây thay thế A–T → G–C qua 3 lần nhân đôi; EMS, acridine…), sinh học (virus HPV, HBV…).',
          '<strong>Hậu quả &amp; ý nghĩa:</strong> Có thể có hại, có lợi hoặc trung tính tùy <em>tổ hợp gene và môi trường</em>. Đột biến gene tạo allele mới — là <strong>nguồn nguyên liệu sơ cấp</strong> cho chọn giống và tiến hóa.'
        ],
        formulas: [
          { label: 'Thay thế 1 cặp A–T bằng G–C', expr: 'ΔL = 0 | ΔN = 0 | ΔH = +1', note: 'Thay G–C bằng A–T: ΔH = −1; cùng loại: ΔH = 0' },
          { label: 'Thêm 1 cặp nucleotide', expr: 'ΔL = +3,4 Å | ΔN = +2 nu | ΔH = +2 (A–T) hoặc +3 (G–C)', note: 'Gây dịch khung đọc mã từ vị trí thêm trở về sau' },
          { label: 'Mất 1 cặp nucleotide', expr: 'ΔL = −3,4 Å | ΔN = −2 nu | ΔH = −2 (A–T) hoặc −3 (G–C)', note: 'Gây dịch khung đọc mã từ vị trí mất trở về sau' },
          { label: 'Tác động của 5-BU', expr: 'A–T → A–5BU → G–5BU → G–C', note: 'Qua 3 lần nhân đôi tạo 1 cặp G–C đột biến' }
        ],
        tables: [
          {
            caption: 'So sánh 3 dạng đột biến điểm (đã hiệu đính ±2 nu khi thêm/mất 1 cặp nu)',
            headers: ['Dạng đột biến điểm', 'Δ Chiều dài (L)', 'Δ Tổng số nu (N)', 'Δ Liên kết H', 'Mức độ ảnh hưởng dịch mã'],
            rows: [
              ['Thay thế 1 cặp nu', '0 Å', '0 nu', '−1, 0 hoặc +1', 'Chỉ đổi tối đa 1 aa (hoặc đồng nghĩa, hoặc vô nghĩa nếu tạo stop codon)'],
              ['Thêm 1 cặp nu', '+3,4 Å', '+2 nu', '+2 hoặc +3', 'Dịch khung từ vị trí đột biến → đổi hàng loạt aa'],
              ['Mất 1 cặp nu', '−3,4 Å', '−2 nu', '−2 hoặc −3', 'Dịch khung từ vị trí đột biến → đổi hàng loạt aa']
            ]
          }
        ],
        flashcards: [
          { q: 'Phân biệt đột biến gene và thể đột biến?', a: '<strong>Thể đột biến</strong> là cá thể mang gene đột biến <em>đã biểu hiện ra kiểu hình</em> (nếu đột biến lặn ở Aa thì chưa phải thể đột biến).' },
          { q: 'Gene bị mất 1 cặp G–C thì chiều dài, số nu và số liên kết H đổi như thế nào?', a: 'Giảm <strong>3,4 Å</strong>, giảm <strong>2 nu</strong>, giảm <strong>3 liên kết hydrogen</strong>.' },
          { q: 'Vì sao đột biến thay thế 1 cặp nu thường ít nghiêm trọng hơn mất/thêm 1 cặp nu?', a: 'Vì không làm dịch khung đọc mã, thường chỉ ảnh hưởng tối đa <strong>1 amino acid</strong> (hoặc không đổi do tính thoái hóa).' }
        ]
      }
    ]
  },
  {
    id: 'chr',
    title: 'Di truyền NST & Quy luật di truyền',
    subtitle: 'Cấu trúc & đột biến NST, Mendel, mở rộng, liên kết, ngoài nhân & mức phản ứng',
    icon: 'layers',
    badge: 'Chuyên đề 2',
    color: '#0284c7',
    lessons: [
      {
        id: 'b5',
        title: 'Bài 5: Nhiễm sắc thể và cơ chế di truyền NST',
        summary: 'Cấu trúc siêu hiển vi (nucleosome → chromatid) và cơ chế nguyên phân, giảm phân, thụ tinh duy trì bộ NST.',
        keywords: ['NST', 'nucleosome', 'histone', '10nm', '30nm', '300nm', '700nm', 'tâm động', 'kì giữa', 'nguyên phân', 'giảm phân'],
        bullets: [
          '<strong>Cấu tạo NST (nhân thực):</strong> Gồm 1 phân tử DNA mạch kép thẳng liên kết với protein histone. Quan sát rõ nhất hình thái, số lượng vào <strong>kì giữa</strong> nguyên phân (đóng xoắn cực đại).',
          '<strong>Đơn vị cơ bản:</strong> <em>Nucleosome</em> gồm lõi 8 phân tử protein histone và ~146–147 cặp nucleotide (1¾ vòng DNA).',
          '<strong>Các cấp độ xoắn:</strong> Nucleosome → Sợi cơ bản (<strong>10–11 nm</strong>) → Sợi nhiễm sắc (<strong>30 nm</strong>) → Vùng xếp cuộn / siêu xoắn (<strong>300 nm</strong>) → Chromatid (<strong>700 nm</strong>) → NST kép kì giữa (<strong>1400 nm</strong>).',
          '<strong>3 vùng chức năng của NST:</strong> Đầu mút (telomere — bảo vệ NST), tâm động (gắn thoi phân bào giúp NST phân li), trình tự khởi đầu nhân đôi.'
        ],
        formulas: [
          { label: 'Số nucleosome xấp xỉ', expr: '≈ L<sub>DNA</sub> / (146–200 cặp nu)', note: 'Mỗi nucleosome có lõi 8 histone + ~146 cặp nu DNA quấn quanh' },
          { label: 'Tỉ lệ DNA kép nhân đôi', expr: 'Pha S kì trung gian: 2n đơn → 2n kép', note: 'Tiếp hợp & trao đổi chéo chỉ xảy ra ở kì đầu giảm phân I' }
        ],
        tables: [],
        flashcards: [
          { q: 'Đường kính sợi cơ bản, sợi nhiễm sắc, sợi siêu xoắn và chromatid lần lượt là bao nhiêu?', a: '<strong>10 nm → 30 nm → 300 nm → 700 nm</strong> (NST kép kì giữa: 1400 nm).' },
          { q: 'Đơn vị cơ bản cấu tạo nên NST ở sinh vật nhân thực là gì?', a: '<strong>Nucleosome</strong> (8 protein histone + đoạn DNA ~146–147 cặp nu).' },
          { q: 'Ở kì nào của quá trình phân bào quan sát rõ nhất hình thái NST?', a: '<strong>Kì giữa</strong> (khi NST đóng xoắn cực đại và xếp thành hàng trên mặt phẳng xích đạo).' }
        ]
      },
      {
        id: 'b6',
        title: 'Bài 6: Đột biến nhiễm sắc thể',
        summary: 'Đột biến cấu trúc (mất, lặp, đảo, chuyển đoạn) và đột biến số lượng (lệch bội, tự đa bội, dị đa bội).',
        keywords: ['đột biến NST', 'mất đoạn', 'lặp đoạn', 'đảo đoạn', 'chuyển đoạn', 'lệch bội', 'thể ba', 'thể một', 'tự đa bội', 'dị đa bội', 'Down'],
        bullets: [
          '<strong>Đột biến cấu trúc (4 dạng):</strong> <em>Mất đoạn</em> (giảm số gene, thường gây hại nhất; dùng xác định vị trí gene); <em>Lặp đoạn</em> (tăng bản sao gene, nguyên liệu tiến hóa, ví dụ men amylase ở đại mạch); <em>Đảo đoạn</em> (đổi trình tự, có thể giảm khả năng sinh sản); <em>Chuyển đoạn</em> (trao đổi giữa các NST không tương đồng, tạo giống mới hoặc gây bệnh bạch cầu dòng tủy mạn).',
          '<strong>Đột biến lệch bội (dị bội):</strong> Thay đổi số lượng ở 1 hoặc vài cặp NST: thể không (<code>2n − 2</code>), thể một (<code>2n − 1</code>), thể ba (<code>2n + 1</code>, vd: hội chứng <strong>Down</strong> 3 NST 21, Klinefelter XXY), thể bốn (<code>2n + 2</code>).',
          '<strong>Đột biến đa bội:</strong> <em>Tự đa bội</em> (tăng nguyên bội cùng bộ NST loài: 3n — quả không hạt, 4n — năng suất cao). <em>Dị đa bội</em> (lai xa + đa bội hóa tạo thể song nhị bội <code>2n<sub>A</sub> + 2n<sub>B</sub></code> hữu thụ).'
        ],
        formulas: [
          { label: 'Số loại thể một / thể ba tối đa', expr: 'n (với bộ lưỡng bội 2n)', note: 'Tương ứng n cặp NST tương đồng' },
          { label: 'Tỉ lệ giao tử của thể tam bội / tứ bội (AAAa, AAaa…)', expr: 'AAaa → 1/6 AA : 4/6 Aa : 1/6 aa', note: 'Quy tắc hình chữ nhật (tứ giác): 4 cạnh + 2 đường chéo' }
        ],
        tables: [],
        flashcards: [
          { q: 'Dạng đột biến cấu trúc NST nào thường được ứng dụng để loại bỏ gene có hại?', a: '<strong>Mất đoạn nhỏ</strong> (hoặc chuyển đoạn có lợi).' },
          { q: 'Hội chứng Down ở người thuộc dạng đột biến nào?', a: 'Đột biến <strong>lệch bội thể ba</strong> (3 nhiễm sắc thể số 21: 2n + 1 = 47).' },
          { q: 'Thể dị hợp tứ bội AAaa tạo ra giao tử với tỉ lệ như thế nào?', a: '<strong>1/6 AA : 4/6 Aa : 1/6 aa</strong>.' }
        ]
      },
      {
        id: 'b7',
        title: 'Bài 7: Di truyền học Mendel & Mở rộng học thuyết',
        summary: 'Quy luật phân li, phân li độc lập, phép lai phân tích, trội không hoàn toàn, đồng trội (nhóm máu ABO) và tương tác gene.',
        keywords: ['Mendel', 'phân li', 'phân li độc lập', 'lai phân tích', 'trội không hoàn toàn', 'đồng trội', 'nhóm máu ABO', 'tương tác gene', '9:7', '9:6:1', 'cộng gộp'],
        bullets: [
          '<strong>Quy luật phân li:</strong> Mỗi tính trạng do 1 cặp allele quy định; P thuần chủng tương phản → F<sub>1</sub> đồng tính trội → F<sub>2</sub>: <code>1 AA : 2 Aa : 1 aa</code> (KH: <strong>3 : 1</strong>).',
          '<strong>Phép lai phân tích:</strong> Lai cá thể kiểu hình trội (<code>A-</code>) với cá thể đồng hợp lặn (<code>aa</code>). Nếu đời con 100% trội → P là <code>AA</code>; nếu 1 trội : 1 lặn → P là <code>Aa</code>.',
          '<strong>Phân li độc lập:</strong> Các cặp allele nằm trên các cặp NST khác nhau phân li độc lập → <code>AaBb × AaBb</code> cho KH <strong>9 : 3 : 3 : 1</strong> (số KG = 3<sup>n</sup>, số KH = 2<sup>n</sup>).',
          '<strong>Trội không hoàn toàn &amp; Đồng trội:</strong> Trội không hoàn toàn cho KH trung gian ở dị hợp (1 : 2 : 1). Đồng trội: cả 2 allele đều biểu hiện (nhóm máu AB: <code>I<sup>A</sup>I<sup>B</sup></code>; lưu ý nhóm B là <code>I<sup>B</sup>I<sup>B</sup>, I<sup>B</sup>I<sup>O</sup></code>!).',
          '<strong>Tương tác gene không allele:</strong> Từ tỉ lệ <code>9 A-B- : 3 A-bb : 3 aaB- : 1 aabb</code> biến đổi thành bổ sung (<strong>9 : 7</strong> hoặc <strong>9 : 6 : 1</strong> hoặc <strong>9 : 3 : 4</strong>), át chế (12 : 3 : 1; 13 : 3), cộng gộp (15 : 1 hoặc tỉ lệ tổ hợp C<sub>2n</sub><sup>k</sup>).'
        ],
        formulas: [
          { label: 'Số loại giao tử tối đa (n cặp dị hợp PLĐL)', expr: '2<sup>n</sup> loại giao tử', note: 'Ví dụ AaBbDd (n = 3) → 2³ = 8 loại giao tử' },
          { label: 'Tỉ lệ KH đặc trưng khi lai AaBb × AaBb', expr: '9 A-B- : 3 A-bb : 3 aaB- : 1 aabb', note: '4 KG quy định A-B-; 5 KG còn lại không đủ cả A và B' },
          { label: 'Số kiểu gene về 1 gene có m allele (NST thường)', expr: 'm(m + 1) / 2', note: 'Ví dụ nhóm máu ABO (m = 3): 6 kiểu gene' }
        ],
        tables: [
          {
            caption: 'Bảng các phép lai đơn tính trạng (trội hoàn toàn — đã hiệu đính dòng cuối)',
            headers: ['Kiểu gene P', 'Tỉ lệ kiểu gene F₁', 'Tỉ lệ kiểu hình F₁'],
            rows: [
              ['AA × AA', '100% AA', '100% trội (A-)'],
              ['AA × Aa', '1 AA : 1 Aa', '100% trội (A-)'],
              ['AA × aa', '100% Aa', '100% trội (A-)'],
              ['Aa × Aa', '1 AA : 2 Aa : 1 aa', '3 trội : 1 lặn'],
              ['Aa × aa', '1 Aa : 1 aa', '1 trội : 1 lặn'],
              ['aa × aa', '100% aa', '100% lặn (aa)']
            ]
          },
          {
            caption: 'Hệ nhóm máu ABO ở người (đã hiệu đính nhóm B)',
            headers: ['Nhóm máu', 'Kiểu gene', 'Ghi chú di truyền'],
            rows: [
              ['A', 'I<sup>A</sup>I<sup>A</sup>, I<sup>A</sup>I<sup>O</sup>', 'I<sup>A</sup> trội hoàn toàn so với I<sup>O</sup>'],
              ['B', 'I<sup>B</sup>I<sup>B</sup>, I<sup>B</sup>I<sup>O</sup>', 'I<sup>B</sup> trội hoàn toàn so với I<sup>O</sup>'],
              ['AB', 'I<sup>A</sup>I<sup>B</sup>', 'I<sup>A</sup> và I<sup>B</sup> đồng trội'],
              ['O', 'I<sup>O</sup>I<sup>O</sup>', 'Đồng hợp lặn']
            ]
          }
        ],
        flashcards: [
          { q: 'Phép lai nào dùng để kiểm tra kiểu gene của cá thể mang tính trạng trội?', a: '<strong>Phép lai phân tích</strong> (lai với cá thể đồng hợp lặn <code>aa</code>).' },
          { q: 'Trong tương tác bổ sung 9 đỏ : 7 trắng (A-B-: đỏ), có bao nhiêu kiểu gene quy định hoa đỏ và hoa trắng?', a: '<strong>4 kiểu gene</strong> hoa đỏ (AABB, AABb, AaBB, AaBb) và <strong>5 kiểu gene</strong> hoa trắng.' },
          { q: 'Bố mẹ đều có nhóm máu AB thì đời con có thể xuất hiện những nhóm máu nào?', a: '<strong>A, B, AB</strong> (tỉ lệ 1 I<sup>A</sup>I<sup>A</sup> : 2 I<sup>A</sup>I<sup>B</sup> : 1 I<sup>B</sup>I<sup>B</sup>; không có nhóm O).' }
        ]
      },
      {
        id: 'b8',
        title: 'Bài 8: Liên kết giới tính, Liên kết gene & Hoán vị gene',
        summary: 'Di truyền trên vùng không tương đồng X/Y, di truyền liên kết hoàn toàn và hoán vị gene (tần số f ≤ 50%).',
        keywords: ['Morgan', 'ruồi giấm', 'liên kết giới tính', 'di truyền chéo', 'liên kết gene', 'hoán vị gene', 'tần số hoán vị', 'f'],
        bullets: [
          '<strong>Di truyền liên kết giới tính:</strong> Gene trên vùng không tương đồng của NST X (vd: mù màu, máu khó đông) biểu hiện <em>di truyền chéo</em> (mẹ → con trai, bố → con gái). Gene trên Y chỉ truyền thẳng cho giới dị giao tử (bố → con trai).',
          '<strong>Liên kết gene hoàn toàn (Morgan):</strong> Các gene trên cùng 1 NST di truyền cùng nhau → hạn chế biến dị tổ hợp, duy trì nhóm gene quý.',
          '<strong>Hoán vị gene:</strong> Do trao đổi chéo giữa 2 chromatid khác nguồn trong cặp NST tương đồng ở <em>kì đầu giảm phân I</em> → tăng biến dị tổ hợp, dùng lập <strong>bản đồ di truyền</strong> (1 cM = 1% HVG).'
        ],
        formulas: [
          { label: 'Giao tử liên kết &amp; hoán vị (AB/ab, tần số f)', expr: 'AB = ab = (1 − f) / 2 | Ab = aB = f / 2', note: 'Luôn có 0% ≤ f ≤ 50%' },
          { label: 'Tỉ lệ KH trội–trội (A-B-) trong phép lai F₁ × F₁', expr: 'A-B- = 0,5 + aabb', note: 'A-bb = aaB- = 0,25 − aabb (dùng giải nhanh mọi bài LKG/HVG)' }
        ],
        tables: [],
        flashcards: [
          { q: 'Công thức liên hệ nhanh giữa A-B- và aabb khi lai hai cá thể dị hợp 2 cặp gene trên 1 cặp NST (trội hoàn toàn)?', a: '<strong>A-B- = 0,5 + aabb</strong> và <strong>A-bb = aaB- = 0,25 − aabb</strong>.' },
          { q: 'Tần số hoán vị gene (f) tối đa bằng bao nhiêu và vì sao?', a: 'Tối đa <strong>50%</strong> (vì trao đổi chéo giữa 2 trong 4 chromatid chỉ tạo tối đa 50% giao tử hoán vị).' },
          { q: 'Một tế bào sinh tinh AB/ab giảm phân có xảy ra HVG tạo ra tỉ lệ giao tử như thế nào?', a: '<strong>1 AB : 1 ab : 1 Ab : 1 aB</strong> (mỗi loại 25%).' }
        ]
      },
      {
        id: 'b9',
        title: 'Bài 9: Di truyền gene ngoài nhân',
        summary: 'Thí nghiệm Correns trên cây hoa phấn, đặc điểm di truyền theo dòng mẹ của gene ti thể và lục lạp.',
        keywords: ['gene ngoài nhân', 'tế bào chất', 'dòng mẹ', 'Correns', 'hoa phấn', 'Mirabilis jalapa', 'ti thể', 'lục lạp'],
        bullets: [
          '<strong>Phát hiện:</strong> Correns (1909) nghiên cứu màu lá cây hoa phấn (<em>Mirabilis jalapa</em>) — kết quả lai thuận và lai nghịch khác nhau, đời con luôn có kiểu hình giống <strong>cây mẹ</strong>.',
          '<strong>Cơ chế:</strong> Khi thụ tinh, hợp tử hầu như chỉ nhận tế bào chất (chứa ti thể, lục lạp) từ giao tử cái (trứng/noãn).',
          '<strong>Đặc điểm:</strong> Gene nhân đôi và phân li không đồng đều trong phân bào → một cá thể có thể mang các tính trạng loang lổ/đốm khác nhau.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Dấu hiệu nhận biết đặc trưng nhất của di truyền gene ngoài nhân là gì?', a: 'Kết quả <strong>lai thuận – lai nghịch khác nhau</strong> và đời con luôn mang kiểu hình giống <strong>mẹ</strong>.' }
        ]
      },
      {
        id: 'b10',
        title: 'Bài 10: Kiểu gene, môi trường & kiểu hình',
        summary: 'Thường biến (sự mềm dẻo kiểu hình), mức phản ứng và tương tác kiểu gene – môi trường trong thực tiễn.',
        keywords: ['thường biến', 'mức phản ứng', 'kiểu gene', 'môi trường', 'mềm dẻo kiểu hình', 'cẩm tú cầu', 'thỏ Himalayan'],
        bullets: [
          '<strong>Mối quan hệ:</strong> Kiểu hình là kết quả tương tác giữa <em>kiểu gene</em> (quy định giới hạn năng suất) và <em>môi trường</em> (ảnh hưởng mức độ biểu hiện cụ thể).',
          '<strong>Thường biến (mềm dẻo kiểu hình):</strong> Biến đổi kiểu hình của cùng 1 kiểu gene trước môi trường khác nhau; <em>không di truyền được</em>, giúp sinh vật thích nghi tạm thời.',
          '<strong>Mức phản ứng:</strong> Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các môi trường khác nhau. Do <strong>kiểu gene quy định</strong> nên <em>di truyền được</em>. Tính trạng số lượng thường có mức phản ứng rộng hơn tính trạng chất lượng.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Mức phản ứng do yếu tố nào quy định và có di truyền được không?', a: 'Do <strong>kiểu gene quy định</strong> và <strong>có di truyền được</strong>.' },
          { q: 'Để xác định mức phản ứng của một kiểu gene ở thực vật, người ta dùng phương pháp nào?', a: 'Nhân giống vô tính tạo ra nhiều cá thể có <strong>cùng kiểu gene</strong> rồi nuôi trồng trong các điều kiện môi trường khác nhau.' }
        ]
      }
    ]
  },
  {
    id: 'app',
    title: 'Di truyền học ứng dụng',
    subtitle: 'Hệ gene, công nghệ DNA tái tổ hợp, tạo giống sinh vật biến đổi gene & lai hữu tính',
    icon: 'flask',
    badge: 'Chuyên đề 3',
    color: '#059669',
    lessons: [
      {
        id: 'b11',
        title: 'Bài 11: Hệ gene, công nghệ gene & ứng dụng',
        summary: 'Dự án hệ gene người, kĩ thuật DNA tái tổ hợp (enzyme cắt/nối, plasmid), PCR, sinh vật chuyển gene và đạo đức sinh học.',
        keywords: ['hệ gene', 'DNA tái tổ hợp', 'plasmid', 'enzyme cắt giới hạn', 'restrictase', 'ligase', 'GMO', 'sinh vật chuyển gene', 'nhân bản vô tính', 'Dolly'],
        bullets: [
          '<strong>Hệ gene (genome):</strong> Toàn bộ trình tự nucleotide trên DNA có trong 1 tế bào (nội dung nhân + ti thể/lục lạp).',
          '<strong>Công nghệ DNA tái tổ hợp (3 bước chính):</strong> (1) Tách DNA nguồn &amp; vector (plasmid) → (2) Cắt bằng <em>enzyme cắt giới hạn (restrictase)</em> cùng loại và nối bằng <em>DNA ligase</em> tạo DNA tái tổ hợp → (3) Đưa vào tế bào nhận (biến nạp/tải nạp) và phân lập dòng tế bào mang gene chuyển.',
          '<strong>Ứng dụng nổi bật:</strong> Vi khuẩn <em>E. coli</em> sản xuất insulin người; lúa vàng giàu β-carotene; bông Bt kháng sâu; cừu sản xuất protein người trong sữa; liệu pháp gene và nhận dạng cá thể (DNA fingerprinting).'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Trong kĩ thuật chuyển gene, 2 loại enzyme chủ chốt để tạo DNA tái tổ hợp là gì?', a: '<strong>Enzyme cắt giới hạn (restrictase)</strong> và <strong>DNA ligase</strong> (enzyme nối).' },
          { q: 'Cừu Dolly được tạo ra bằng kĩ thuật nào?', a: '<strong>Nhân bản vô tính bằng chuyển nhân tế bào sinh dưỡng</strong> (đưa nhân tế bào vú vào trứng đã bỏ nhân).' }
        ]
      },
      {
        id: 'b12',
        title: 'Bài 12: Thành tựu chọn, tạo giống bằng lai hữu tính',
        summary: 'Ưu thế lai (F₁), thoái hóa giống do tự thụ/giao phối cận huyết và các thành tựu chọn giống ở Việt Nam.',
        keywords: ['ưu thế lai', 'thoái hóa giống', 'tự thụ phấn', 'giao phối gần', 'giống thuần chủng', 'lai kinh tế'],
        bullets: [
          '<strong>Ưu thế lai:</strong> Con lai F<sub>1</sub> có năng suất, sức sống, chống chịu cao hơn hẳn bố mẹ (liên quan giả thuyết siêu trội — trạng thái dị hợp tử cao).',
          '<strong>Đặc điểm quan trọng:</strong> Ưu thế lai <strong>biểu hiện cao nhất ở F<sub>1</sub></strong> và giảm dần qua các thế hệ sau → không dùng con lai F<sub>1</sub> làm giống (chỉ dùng cho thương phẩm/lai kinh tế).',
          '<strong>Thoái hóa giống:</strong> Tự thụ phấn/giao phối gần làm tăng tần số đồng hợp lặn có hại và giảm dị hợp tử.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Vì sao không nên dùng con lai F₁ có ưu thế lai cao để làm giống?', a: 'Vì ở các thế hệ sau tỉ lệ <strong>dị hợp tử giảm dần</strong>, đồng hợp tăng → ưu thế lai giảm và phân li tính trạng.' }
        ]
      }
    ]
  },
  {
    id: 'pop',
    title: 'Di truyền quần thể & Phả hệ',
    subtitle: 'Vốn gene, tự thụ phấn, ngẫu phối (Hardy–Weinberg), di truyền người & tư vấn di truyền',
    icon: 'users',
    badge: 'Chuyên đề 4',
    color: '#0d9488',
    lessons: [
      {
        id: 'b13',
        title: 'Bài 13: Di truyền học quần thể',
        summary: 'Tần số allele, kiểu gene, cấu trúc quần thể tự thụ phấn qua n thế hệ và định luật Hardy–Weinberg.',
        keywords: ['vốn gene', 'tần số allele', 'Hardy-Weinberg', 'cân bằng di truyền', 'ngẫu phối', 'tự thụ phấn', 'đồng hợp', 'dị hợp'],
        bullets: [
          '<strong>Vốn gene:</strong> Tập hợp tất cả các allele của tất cả các gene trong quần thể tại một thời điểm xác định.',
          '<strong>Quần thể tự thụ phấn:</strong> Qua các thế hệ, <em>tần số allele không đổi</em>, tỉ lệ dị hợp giảm dần 1/2 mỗi thế hệ, tỉ lệ đồng hợp tăng dần → phân hóa thành các dòng thuần.',
          '<strong>Điều kiện cân bằng Hardy–Weinberg:</strong> Kích thước quần thể lớn, giao phối ngẫu nhiên, không có chọn lọc tự nhiên, không có đột biến, không có di – nhập gene (cách li).',
          '<strong>Lưu ý vàng:</strong> Nếu gene nằm trên NST thường chưa cân bằng thì chỉ cần <strong>1 thế hệ ngẫu phối</strong> sẽ đạt trạng thái cân bằng (với điều kiện không đổi tần số allele).'
        ],
        formulas: [
          { label: 'Tần số allele từ cấu trúc d AA : h Aa : r aa', expr: 'p(A) = d + h/2 | q(a) = r + h/2', note: 'Luôn kiểm tra p + q = 1 và d + h + r = 1' },
          { label: 'Cân bằng Hardy–Weinberg (ngẫu phối)', expr: 'p² AA + 2pq Aa + q² aa = 1', note: 'Nhận biết nhanh: √d + √r = 1 hoặc h² = 4·d·r' },
          { label: 'Tự thụ phấn sau n thế hệ (P: d AA : h Aa : r aa)', expr: 'Aa = h / 2<sup>n</sup> | AA = d + (h − Aa)/2 | aa = r + (h − Aa)/2', note: 'Dị hợp giảm một nửa sau mỗi thế hệ' },
          { label: 'Dị hợp cực đại trong quần thể cân bằng', expr: 'max(2pq) = 0,5 khi p = q = 0,5', note: 'Hay xuất hiện trong câu hỏi Đúng/Sai' }
        ],
        tables: [],
        flashcards: [
          { q: 'Quần thể cân bằng có tỉ lệ aa = 0,16 thì tần số Aa là bao nhiêu?', a: 'q = √0,16 = 0,4 ⇒ p = 0,6 ⇒ Aa = 2pq = 2 × 0,6 × 0,4 = <strong>0,48</strong>.' },
          { q: 'Dấu hiệu nhận biết nhanh quần thể d AA : h Aa : r aa đạt cân bằng Hardy–Weinberg?', a: '<strong>√d + √r = 1</strong> (tương đương <strong>(h/2)² = d × r</strong>).' },
          { q: 'Cho P: 0,4 AA : 0,6 Aa tự thụ phấn qua 2 thế hệ. Tỉ lệ Aa ở F₂?', a: 'Aa = 0,6 / 2² = <strong>0,15 (15%)</strong>.' }
        ]
      },
      {
        id: 'b14',
        title: 'Bài 14: Di truyền học người & Phả hệ',
        summary: 'Quy tắc đọc phả hệ nhanh, bệnh di truyền do đột biến gene/NST và tư vấn di truyền y học.',
        keywords: ['phả hệ', 'di truyền người', 'tư vấn di truyền', 'bạch tạng', 'mù màu', 'máu khó đông', 'Down', 'chọc ối', 'sinh thiết gai nhau'],
        bullets: [
          '<strong>Quy tắc vàng từ Lưu ý GK1:</strong> Bố mẹ bình thường sinh con bị bệnh ⇒ <em>Bệnh do allele lặn</em>, và cả bố lẫn mẹ đều mang kiểu gene dị hợp (<code>Aa</code>); người con bình thường sẽ có tỉ lệ <code>1/3 AA : 2/3 Aa</code>.',
          '<strong>Phân biệt NST thường vs NST X:</strong> Bố mẹ bình thường sinh <em>con gái bị bệnh</em> ⇒ Chắc chắn <strong>gene lặn nằm trên NST thường</strong>. Bố mẹ bị bệnh sinh <em>con gái bình thường</em> ⇒ Chắc chắn <strong>gene trội nằm trên NST thường</strong>.',
          '<strong>Xác định xác suất:</strong> Luôn nhân xác suất kiểu gene bố × kiểu gene mẹ × xác suất sinh con theo yêu cầu (nhớ nhân 1/2 nếu đề hỏi rõ “con trai” hoặc “con gái” trên NST thường!).',
          '<strong>Y học tư vấn:</strong> Sàng lọc trước sinh (chọc dò dịch ối, sinh thiết tua nhau thai) giúp phát hiện sớm bệnh/tật di truyền (Down, bạch tạng, PKU…).'
        ],
        formulas: [
          { label: 'Bố mẹ đều Aa × Aa sinh con bình thường', expr: 'P(AA) = 1/3 | P(Aa) = 2/3', note: 'Loại trừ aa nên mẫu số chỉ còn 3 phần!' },
          { label: 'Sinh 2 con: 1 trai bệnh, 1 gái bình thường', expr: 'Chú ý nhân xác suất giới tính (1/2) và hoán vị thứ tự', note: 'Đọc kỹ đề hỏi “đứa đầu… đứa sau…” hay không phân biệt thứ tự' }
        ],
        tables: [],
        flashcards: [
          { q: 'Bố mẹ bình thường sinh ra con gái bị bệnh → kết luận chắc chắn điều gì?', a: 'Bệnh do <strong>allele lặn nằm trên NST thường</strong> quy định (cả bố và mẹ đều dị hợp Aa).' },
          { q: 'Nếu bố mẹ đều dị hợp Aa, xác suất người con bình thường mang allele gây bệnh (Aa) là bao nhiêu?', a: '<strong>2/3</strong> (vì chỉ xét trong nhóm bình thường: 1 AA : 2 Aa).' }
        ]
      }
    ]
  },
  {
    id: 'evo',
    title: 'Tiến hóa & Sinh thái học',
    subtitle: 'Bằng chứng tiến hóa, Darwin, thuyết hiện đại, sinh thái cá thể – quần thể – quần xã – hệ sinh thái',
    icon: 'leaf',
    badge: 'Chuyên đề 5',
    color: '#15803d',
    lessons: [
      {
        id: 'b15',
        title: 'Bài 15: Bằng chứng tiến hóa',
        summary: 'Cơ quan tương đồng, cơ quan tương tự, cơ quan thoái hóa, bằng chứng phôi sinh học, địa lí sinh học và sinh học phân tử.',
        keywords: ['tương đồng', 'tương tự', 'thoái hóa', 'hóa thạch', 'sinh học phân tử', 'tiến hóa phân li', 'tiến hóa đồng quy'],
        bullets: [
          '<strong>Cơ quan tương đồng:</strong> Cùng nguồn gốc, có thể khác chức năng (tay người, cánh dơi, vây cá voi) → phản ánh <em>tiến hóa phân li</em>.',
          '<strong>Cơ quan tương tự:</strong> Khác nguồn gốc, cùng chức năng (cánh côn trùng và cánh chim) → phản ánh <em>tiến hóa đồng quy</em>.',
          '<strong>Bằng chứng sinh học phân tử (chính xác nhất):</strong> So sánh trình tự DNA và protein (amino acid) xác định mối quan hệ họ hàng gần/xa.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Cánh chim và cánh bướm là cơ quan tương đồng hay tương tự?', a: '<strong>Cơ quan tương tự</strong> (khác nguồn gốc, cùng chức năng bay — tiến hóa đồng quy).' },
          { q: 'Bằng chứng nào xác định chính xác nhất mối quan hệ họ hàng giữa các loài?', a: '<strong>Bằng chứng sinh học phân tử</strong> (so sánh trình tự DNA/protein).' }
        ]
      },
      {
        id: 'b16',
        title: 'Bài 16: Quan niệm Darwin về CLTN',
        summary: 'Biến dị cá thể, đấu tranh sinh tồn, chọn lọc tự nhiên và hình thành đặc điểm thích nghi theo Darwin.',
        keywords: ['Darwin', 'CLTN', 'biến dị cá thể', 'đấu tranh sinh tồn', 'chọn lọc nhân tạo'],
        bullets: [
          '<strong>Nguyên nhân tiến hóa:</strong> Chọn lọc tự nhiên (CLTN) tác động thông qua đặc tính biến dị và di truyền.',
          '<strong>Đối tượng &amp; kết quả CLTN (Darwin):</strong> Tác động trực tiếp lên cá thể, giúp giữ lại biến dị có lợi → hình thành đặc điểm thích nghi và loài mới (phân li tính trạng).',
          '<strong>Hạn chế lịch sử của Darwin:</strong> Chưa giải thích được nguyên nhân phát sinh biến dị và cơ chế di truyền biến dị.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Theo Darwin, hạn chế lớn nhất trong học thuyết của ông là gì?', a: 'Chưa giải thích được <strong>nguyên nhân phát sinh biến dị</strong> và <strong>cơ chế di truyền</strong> các biến dị.' }
        ]
      },
      {
        id: 'b17',
        title: 'Bài 17–18: Thuyết tiến hóa tổng hợp hiện đại',
        summary: 'Tiến hóa nhỏ & lớn, 5 nhân tố tiến hóa (đột biến, di-nhập gene, CLTN, phiêu bạt di truyền, giao phối không ngẫu nhiên).',
        keywords: ['tiến hóa nhỏ', '5 nhân tố tiến hóa', 'CLTN', 'phiêu bạt di truyền', 'yếu tố ngẫu nhiên', 'di-nhập gene', 'giao phối không ngẫu nhiên'],
        bullets: [
          '<strong>Đơn vị tiến hóa cơ sở:</strong> <em>Quần thể</em>. Tiến hóa nhỏ là quá trình biến đổi tần số allele và thành phần kiểu gene của quần thể dẫn tới hình thành loài mới.',
          '<strong>Nguyên liệu tiến hóa:</strong> Đột biến (sơ cấp — tạo allele mới) và biến dị tổ hợp (thứ cấp).',
          '<strong>Giao phối không ngẫu nhiên:</strong> Nhân tố <em>duy nhất</em> không làm thay đổi tần số allele nhưng làm giảm dị hợp, tăng đồng hợp.'
        ],
        formulas: [],
        tables: [
          {
            caption: 'So sánh nhanh 5 nhân tố tiến hóa (trọng tâm thi THPT)',
            headers: ['Nhân tố tiến hóa', 'Đổi tần số allele?', 'Đổi TPKG?', 'Có hướng?', 'Đa dạng di truyền'],
            rows: [
              ['Đột biến', 'Có (rất chậm)', 'Có', 'Vô hướng', 'Tăng (tạo allele mới)'],
              ['Dòng gene (di–nhập gene)', 'Có', 'Có', 'Vô hướng', 'Có thể tăng hoặc giảm'],
              ['Chọn lọc tự nhiên (CLTN)', 'Có', 'Có', 'Có hướng ✓', 'Giảm'],
              ['Phiêu bạt di truyền (YTNN)', 'Có (mạnh ở QT nhỏ)', 'Có', 'Vô hướng', 'Giảm (có thể mất allele có lợi)'],
              ['Giao phối không ngẫu nhiên', 'Không ✗', 'Có', 'Giảm dị hợp', 'Không tăng (giảm đa dạng KG)']
            ]
          }
        ],
        flashcards: [
          { q: 'Nhân tố tiến hóa nào duy nhất làm biến đổi tần số allele theo một hướng xác định?', a: '<strong>Chọn lọc tự nhiên (CLTN)</strong>.' },
          { q: 'Nhân tố tiến hóa nào KHÔNG làm thay đổi tần số allele nhưng làm thay đổi thành phần kiểu gene?', a: '<strong>Giao phối không ngẫu nhiên</strong>.' },
          { q: 'Nhân tố nào có thể loại bỏ hoàn toàn một allele có lợi ra khỏi quần thể nhỏ?', a: '<strong>Phiêu bạt di truyền (yếu tố ngẫu nhiên)</strong>.' }
        ]
      },
      {
        id: 'b19',
        title: 'Bài 19: Phát sinh sự sống & Hình thành loài người',
        summary: 'Tiến hóa hóa học, tiến hóa tiền sinh học, các đại địa chất và các giai đoạn tiến hóa của loài người.',
        keywords: ['tiến hóa hóa học', 'Miller-Urey', 'đại địa chất', 'hình thành loài', 'cách li địa lí', 'cách li sinh sản'],
        bullets: [
          '<strong>3 giai đoạn phát sinh sự sống:</strong> Tiến hóa hóa học (vô cơ → hữu cơ) → Tiến hóa tiền sinh học (tạo tế bào sơ khai) → Tiến hóa sinh học.',
          '<strong>Hình thành loài:</strong> Khác khu vực địa lí (cách li địa lí + CLTN) và cùng khu vực địa lí (cách li tập tính, sinh thái, lai xa + đa bội hóa). Dấu hiệu đánh dấu loài mới hình thành là <strong>cách li sinh sản</strong>.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Tiêu chuẩn quyết định đánh dấu hai quần thể đã phân hóa thành hai loài khác nhau là gì?', a: '<strong>Cách li sinh sản</strong>.' }
        ]
      },
      {
        id: 'b20',
        title: 'Bài 20: Môi trường & Các nhân tố sinh thái',
        summary: 'Nhân tố vô sinh/hữu sinh, giới hạn sinh thái, ổ sinh thái và nhịp sinh học.',
        keywords: ['nhân tố sinh thái', 'giới hạn sinh thái', 'ổ sinh thái', 'nơi ở', 'vô sinh', 'hữu sinh'],
        bullets: [
          '<strong>Giới hạn sinh thái:</strong> Khoảng giá trị xác định của 1 nhân tố sinh thái mà sinh vật có thể tồn tại và phát triển (gồm khoảng thuận lợi và 2 khoảng chống chịu).',
          '<strong>Ổ sinh thái ≠ Nơi ở:</strong> Nơi ở là địa điểm cư trú; ổ sinh thái là không gian sinh thái (mọi nhân tố giới hạn sự tồn tại và vai trò dinh dưỡng). Các loài trùng ổ sinh thái sẽ cạnh tranh khác loài.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Phân biệt nơi ở và ổ sinh thái?', a: '<strong>Nơi ở</strong> là địa điểm cư trú; <strong>ổ sinh thái</strong> là cách loài tồn tại và khai thác nguồn sống (không gian đa chiều các nhân tố sinh thái).' }
        ]
      },
      {
        id: 'b21',
        title: 'Bài 21: Sinh thái học quần thể',
        summary: 'Các đặc trưng cơ bản: mật độ, tỉ lệ giới tính, nhóm tuổi, kiểu phân bố, tăng trưởng J/S và quan hệ hỗ trợ – cạnh tranh.',
        keywords: ['mật độ', 'phân bố', 'theo nhóm', 'đồng đều', 'ngẫu nhiên', 'tăng trưởng chữ J', 'tăng trưởng chữ S', 'cạnh tranh cùng loài'],
        bullets: [
          '<strong>3 kiểu phân bố:</strong> <em>Theo nhóm</em> (phổ biến nhất, môi trường không đều, hỗ trợ nhau), <em>đồng đều</em> (môi trường đều, cạnh tranh gay gắt), <em>ngẫu nhiên</em> (môi trường đều, không cạnh tranh gay gắt).',
          '<strong>Tăng trưởng quần thể:</strong> Đường cong chữ <strong>J</strong> (tiềm năng sinh học, nguồn sống dồi dào) vs chữ <strong>S</strong> (thực tế, nguồn sống bị giới hạn bởi sức chứa K).',
          '<strong>Cạnh tranh cùng loài:</strong> Không làm loài tuyệt diệt mà giúp điều chỉnh số lượng cá thể phù hợp với sức chứa môi trường.'
        ],
        formulas: [
          { label: 'Kích thước quần thể sau biến động', expr: 'N<sub>t</sub> = N<sub>0</sub> + B − D + I − E', note: 'B: sinh, D: tử, I: nhập cư, E: xuất cư' },
          { label: 'Mật độ cá thể', expr: 'D = N / S (hoặc V)', note: 'Đặc trưng quan trọng nhất quyết định mức sử dụng nguồn sống' }
        ],
        tables: [],
        flashcards: [
          { q: 'Kiểu phân bố nào phổ biến nhất trong tự nhiên và vì sao?', a: '<strong>Phân bố theo nhóm</strong> — do điều kiện môi trường không đồng đều và các cá thể thường tụ hợp để hỗ trợ nhau.' }
        ]
      },
      {
        id: 'b22',
        title: 'Bài 22: Sinh thái học quần xã',
        summary: 'Độ đa dạng, loài ưu thế, loài đặc trưng, các mối quan hệ khác loài và diễn thế sinh thái.',
        keywords: ['quần xã', 'loài ưu thế', 'loài đặc trưng', 'cộng sinh', 'hội sinh', 'hợp tác', 'ký sinh', 'ức chế cảm nhiễm', 'diễn thế nguyên sinh', 'diễn thế thứ sinh'],
        bullets: [
          '<strong>Quan hệ hỗ trợ:</strong> Cộng sinh (+/+, bắt buộc), hợp tác (+/+, không bắt buộc), hội sinh (+/0).',
          '<strong>Quan hệ đối kháng:</strong> Cạnh tranh (−/−), vật ăn thịt – con mồi (+/−), kí sinh (+/−), ức chế – cảm nhiễm (−/0).',
          '<strong>Diễn thế sinh thái:</strong> <em>Nguyên sinh</em> (bắt đầu từ môi trường chưa có sinh vật → quần xã đỉnh cực); <em>Thứ sinh</em> (bắt đầu từ nơi đã có quần xã bị suy thoái/tàn phá).'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Khác nhau giữa cộng sinh và hợp tác?', a: '<strong>Cộng sinh</strong> bắt buộc cả 2 loài cùng tồn tại; <strong>hợp tác</strong> cả 2 đều có lợi nhưng không bắt buộc.' }
        ]
      },
      {
        id: 'b23',
        title: 'Bài 23: Hệ sinh thái',
        summary: 'Thành phần hệ sinh thái, chuỗi & lưới thức ăn, bậc dinh dưỡng, tháp sinh thái và hiệu suất sinh thái (~10%).',
        keywords: ['hệ sinh thái', 'sinh vật sản xuất', 'sinh vật tiêu thụ', 'sinh vật phân giải', 'chuỗi thức ăn', 'tháp năng lượng', 'hiệu suất sinh thái'],
        bullets: [
          '<strong>Thành phần:</strong> Nhân tố vô sinh (sinh cảnh) + quần xã sinh vật (SV sản xuất, SV tiêu thụ, SV phân giải).',
          '<strong>Dòng năng lượng:</strong> Đi 1 chiều qua các bậc dinh dưỡng, thất thoát ~90% ở mỗi bậc (chủ yếu qua hô hấp tỏa nhiệt) → <strong>Hiệu suất sinh thái</strong> thường ≈ 10%.',
          '<strong>Tháp năng lượng:</strong> <em>Luôn có dạng chuẩn</em> (đáy rộng, đỉnh nhọn), không bao giờ đảo ngược.'
        ],
        formulas: [
          { label: 'Hiệu suất sinh thái giữa 2 bậc kế tiếp', expr: 'H = (E<sub>bậc sau</sub> / E<sub>bậc trước</sub>) × 100%', note: 'Thường ≈ 10% (phần lớn năng lượng mất qua nhiệt, hô hấp, chất thải)' }
        ],
        tables: [],
        flashcards: [
          { q: 'Loại tháp sinh thái nào luôn có dạng chuẩn (đáy rộng, đỉnh nhọn)?', a: '<strong>Tháp năng lượng</strong>.' },
          { q: 'Ở mỗi bậc dinh dưỡng, khoảng bao nhiêu % năng lượng bị thất thoát (không truyền lên bậc trên)?', a: 'Khoảng <strong>90%</strong> (chỉ ~10% được truyền lên bậc dinh dưỡng kế tiếp).' }
        ]
      },
      {
        id: 'b24',
        title: 'Bài 24: Chu trình sinh – địa – hóa & Sinh quyển',
        summary: 'Chu trình carbon (hiệu ứng nhà kính), chu trình nitrogen (cố định đạm, nitrat hóa, phản nitrat hóa) và chu trình nước.',
        keywords: ['chu trình carbon', 'chu trình nitrogen', 'cố định đạm', 'phản nitrat hóa', 'sinh quyển', 'biến đổi khí hậu'],
        bullets: [
          '<strong>Chu trình carbon:</strong> CO<sub>2</sub> đi vào quần xã qua <em>quang hợp</em>, trả lại khí quyển qua <em>hô hấp, phân giải, đốt nhiên liệu hóa thạch</em>. Gia tăng CO<sub>2</sub> gây hiệu ứng nhà kính.',
          '<strong>Chu trình nitrogen:</strong> Vi khuẩn cố định đạm (Rhizobium, Anabaena) biến N<sub>2</sub> → NH<sub>4</sub><sup>+</sup>; vi khuẩn nitrat hóa → NO<sub>3</sub><sup>−</sup> (cây hấp thụ); vi khuẩn phản nitrat hóa trả lại N<sub>2</sub> khí quyển.'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Thực vật hấp thụ nitrogen dưới hai dạng ion chính nào?', a: '<strong>NH<sub>4</sub><sup>+</sup> (ammonium)</strong> và <strong>NO<sub>3</sub><sup>−</sup> (nitrate)</strong>.' }
        ]
      },
      {
        id: 'b25',
        title: 'Bài 25–26: Phục hồi, bảo tồn & Phát triển bền vững',
        summary: 'Bảo tồn nguyên vị (in-situ) & chuyển vị (ex-situ), đa dạng sinh học, nông nghiệp bền vững và sử dụng hợp lí tài nguyên.',
        keywords: ['bảo tồn', 'in-situ', 'ex-situ', 'phục hồi hệ sinh thái', 'phát triển bền vững', 'đa dạng sinh học'],
        bullets: [
          '<strong>2 chiến lược bảo tồn:</strong> <em>Nguyên vị (in-situ)</em> (bảo vệ ngay trong môi trường sống tự nhiên: vườn quốc gia, khu bảo tồn) và <em>chuyển vị (ex-situ)</em> (vườn thú, vườn thực vật, ngân hàng gene).',
          '<strong>Phát triển bền vững:</strong> Đáp ứng nhu cầu hiện tại mà không làm tổn hại khả năng đáp ứng nhu cầu của thế hệ tương lai (cân bằng kinh tế – xã hội – môi trường).'
        ],
        formulas: [],
        tables: [],
        flashcards: [
          { q: 'Vườn quốc gia Cúc Phương là hình thức bảo tồn nào?', a: '<strong>Bảo tồn nguyên vị (in-situ)</strong>.' }
        ]
      }
    ]
  }
];

// Dữ liệu riêng cho tab "Ôn thi" (tách khỏi phần Lý thuyết chính)
// Nguồn: đặc tả/đặc tả thi tập trung.docx & đặc tả/đặc tả tại lớp.docx
window.BIO_EXAM_SPEC = {
  id: 'dacta',
  title: 'Ôn thi theo Đặc tả',
  subtitle: 'Tách riêng lý thuyết & ma trận với 21 bài tập bám sát 2 đề Thi tập trung và Tại lớp (18 P.I + 4 P.II + 6 P.III).',
  matrix: [
    { id: 'm1', unit: '1. Di truyền giới tính & liên kết giới tính', level: 'NB', exams: ['central', 'class'], req: 'Nêu bộ NST giới tính (XX/XY ở người & thú; ZW/ZZ ở gà trống/gà mái). Nhận diện hiện tượng di truyền chéo trên X và đặc điểm gene trên vùng không tương đồng của Y.', refs: 'Tập trung: P.I C1, C2 · Tại lớp: P.I C1, C2; P.II C1(a,c)' },
    { id: 'm2', unit: '1. Di truyền giới tính & liên kết giới tính', level: 'TH', exams: ['class'], req: 'Phân biệt kết quả lai thuận – nghịch khác nhau do gene trên NST X với do gene ngoài nhân.', refs: 'Tại lớp: P.II C1(b)' },
    { id: 'm3', unit: '1. Di truyền giới tính & liên kết giới tính', level: 'VD', exams: ['central', 'class'], req: 'Tính tỉ lệ máu khó đông, ruồi đực mắt trắng, con đực cánh xám/F₁ từ XᴬXᵃ×XᴬY; tính xác suất con gái/con trai bị mù màu.', refs: 'Tập trung: P.I C9, C18; P.III C4 · Tại lớp: P.I C9, C18; P.II C1(d); P.III C4' },
    { id: 'm4', unit: '2. Liên kết gene & hoán vị gene', level: 'NB', exams: ['central', 'class'], req: 'Khái niệm, ưu điểm sinh học của LKG hoàn toàn. Cơ sở tế bào học của HVG và nhà khoa học phát hiện trên ruồi giấm (Morgan).', refs: 'Tập trung: P.I C3, C4; P.II C2(a) · Tại lớp: P.I C3, C4; P.II C2(a)' },
    { id: 'm5', unit: '2. Liên kết gene & hoán vị gene', level: 'TH', exams: ['central', 'class'], req: 'Số giao tử tối đa khi LKG/HVG; tỉ lệ lai phân tích LKG; thời điểm HVG (kì đầu I); khoảng cách gene – f – bản đồ di truyền; tính 1 loại giao tử HV từ f.', refs: 'Tập trung: P.I C10; P.II C2(b,c); P.III C2 · Tại lớp: P.I C10; P.II C2(b,c); P.III C2' },
    { id: 'm6', unit: '2. Liên kết gene & hoán vị gene', level: 'VD', exams: ['central', 'class'], req: 'Tính tỉ lệ mỗi loại giao tử liên kết (1−f)/2 và giao tử hoán vị f/2 của cơ thể dị hợp đều AB/ab khi biết tần số hoán vị f.', refs: 'Tập trung: P.I C14; P.II C2(d) · Tại lớp: P.I C14; P.II C2(d)' },
    { id: 'm7', unit: '3. Đột biến nhiễm sắc thể', level: 'NB', exams: ['central', 'class'], req: 'Nhận diện mất đoạn (giảm gene), đảo đoạn (không đổi lượng VCDT), thể ba (2n+1), thể không (2n−2), hội chứng Turner (2n−1, XO) và tính số NST.', refs: 'Tập trung: P.I C5, C6; P.II C3(a,b); P.III C1, C6 · Tại lớp: P.I C5, C6; P.II C3(d); P.III C1' },
    { id: 'm8', unit: '3. Đột biến nhiễm sắc thể', level: 'TH', exams: ['central', 'class'], req: 'Chuyển đoạn không tương đồng; lặp đoạn Bar ở ruồi giấm; mất đoạn lập bản đồ gene; cơ chế tạo 4n từ 2n; dị đa bội hữu thụ; hợp tử có giao tử n−1; phản biện “mọi ĐB NST đều có lợi”.', refs: 'Tập trung: P.I C11, C15; P.II C3(c,d); P.III C3 · Tại lớp: P.I C11, C15; P.II C3(a,b,c); P.III C3' },
    { id: 'm9', unit: '4. Di truyền học người & di truyền y học', level: 'NB', exams: ['central', 'class'], req: 'Nhận diện hội chứng đột biến số lượng NST; vai trò của chọc dò dịch ối phân tích DNA, sàng lọc trước sinh và phả hệ.', refs: 'Tập trung: P.I C7; P.II C1(b) · Tại lớp: P.I C7; P.II C4(a)' },
    { id: 'm10', unit: '4. Di truyền học người & di truyền y học', level: 'TH', exams: ['central', 'class'], req: 'Ý nghĩa sàng lọc trước sinh; bệnh PKU (lặn NST thường); hội chứng Down (3 NST 21); tư vấn bệnh bạch tạng; xác suất con bình thường từ Aa×Aa.', refs: 'Tập trung: P.I C12, C16; P.II C1(a,c) · Tại lớp: P.I C12, C16; P.III C6' },
    { id: 'm11', unit: '4. Di truyền học người & di truyền y học', level: 'VD', exams: ['central'], req: 'Phân tích phả hệ bệnh phenylceton niệu (PKU) xác định số người biết chắc kiểu gene và tính xác suất sinh con không mắc bệnh.', refs: 'Tập trung: P.II C1(d); P.III C5' },
    { id: 'm12', unit: '5. Di truyền gene ngoài nhân', level: 'NB', exams: ['central', 'class'], req: 'Lý do DNA ti thể dùng trong pháp y/truy nguồn tổ tiên; thí nghiệm Correns (hoa bốn giờ); bất dục đực TBC; kết quả mẹ lá xanh × bố lá trắng.', refs: 'Tập trung: P.I C8; P.II C4(c,d) · Tại lớp: P.I C8; P.II C4(b); P.III C5' },
    { id: 'm13', unit: '5. Di truyền gene ngoài nhân', level: 'TH/VD', exams: ['central', 'class'], req: 'Bệnh ti thể di truyền từ mẹ; lai lá khảm × lá xanh; [Tại lớp VD] thay thế ti thể (chuyển nhân trứng) và mức độ bệnh không đồng nhất giữa các con.', refs: 'Tập trung: P.I C13, C17; P.II C4(a,b) · Tại lớp: P.I C13, C17; P.II C4(c,d)' }
  ],
  lessons: [
    {
      id: 'dt1',
      title: '1. Di truyền giới tính & liên kết giới tính',
      summary: 'Bộ NST giới tính (XX/XY, ZZ/ZW ở gà), di truyền chéo trên X, gene trên Y và bài toán mù màu / máu khó đông.',
      exams: ['central', 'class'],
      bullets: [
        '<strong>Cơ chế xác định giới tính (NB):</strong> Ở người và động vật có vú: đực <code>XY</code>, cái <code>XX</code>. Ở chim/gà: gà trống (đực) <strong><code>ZZ</code></strong>, gà mái (cái) <strong><code>ZW</code></strong>.',
        '<strong>Gene lặn trên vùng không tương đồng của NST X (NB):</strong> Biểu hiện <strong>di truyền chéo</strong> (bố → con gái, mẹ → con trai), thường gặp ở giới đực nhiều hơn (vd: mù màu, máu khó đông, mắt trắng ruồi giấm).',
        '<strong>Gene trên vùng không tương đồng của NST Y (NB):</strong> Chỉ truyền thẳng ở giới dị giao tử (bố → 100% con trai).',
        '<strong>Phân biệt lai thuận – nghịch (TH — Tại lớp):</strong> Gene trên NST X phân li theo <strong>giới tính</strong>; gene ngoài nhân cho đời con <strong>luôn giống mẹ</strong> ở cả hai giới.'
      ],
      formulas: [
        { label: 'Phép lai X<sup>A</sup>X<sup>a</sup> × X<sup>A</sup>Y', expr: '1 X<sup>A</sup>X<sup>A</sup> : 1 X<sup>A</sup>X<sup>a</sup> : 1 X<sup>A</sup>Y : 1 X<sup>a</sup>Y', note: 'Con đực lặn (X<sup>a</sup>Y) = 1/4 tổng F<sub>1</sub> (1/2 số con đực); con gái lặn = 0' },
        { label: 'Mẹ mang allele lặn truyền cho con trai', expr: 'P(X<sup>a</sup> từ mẹ X<sup>A</sup>X<sup>a</sup>) = 1/2 (50%)', note: 'Xác suất sinh 1 con trai bị mù màu (X<sup>m</sup>Y) từ X<sup>M</sup>X<sup>m</sup> × X<sup>M</sup>Y = 25%' }
      ],
      tables: [
        {
          caption: 'Phân biệt nhanh: Gene trên NST X vs Gene ngoài nhân (P.II Câu 1b — Tại lớp)',
          headers: ['Tiêu chí', 'Gene trên NST X (không tương đồng)', 'Gene ngoài nhân (ti thể, lục lạp)'],
          rows: [
            ['Lai thuận – nghịch', 'Khác nhau, phân li theo giới tính (di truyền chéo)', 'Khác nhau, đời con luôn giống mẹ ở cả 2 giới'],
            ['Tỉ lệ KH đực &amp; cái', 'Không đều (gene lặn thường gặp ở XY nhiều hơn)', 'Như nhau ở cả đực và cái'],
            ['Vai trò của bố', 'Truyền allele trên X cho 100% con gái', 'Hầu như không truyền tế bào chất cho con']
          ]
        }
      ],
      flashcards: [
        { q: 'Bộ NST giới tính của gà trống và gà mái là gì?', a: 'Gà trống (đực): <strong>ZZ</strong> · Gà mái (cái): <strong>ZW</strong>.' },
        { q: 'Cặp vợ chồng X<sup>M</sup>X<sup>m</sup> × X<sup>M</sup>Y có xác suất sinh con gái bị mù màu là bao nhiêu?', a: '<strong>0%</strong> (vì bố bình thường luôn truyền X<sup>M</sup> cho mọi con gái).' },
        { q: 'Khác biệt cốt lõi khi lai thuận nghịch khác nhau do gene trên X so với ngoài nhân?', a: 'Trên X: kết quả phân hóa theo <strong>giới tính</strong> (di truyền chéo). Ngoài nhân: <strong>luôn giống mẹ</strong> ở cả 2 giới.' }
      ]
    },
    {
      id: 'dt2',
      title: '2. Liên kết gene & hoán vị gene',
      summary: 'Morgan & ruồi giấm, ưu điểm LKG, thời điểm xảy ra HVG (kì đầu I), bản đồ di truyền và công thức giao tử LK/HV.',
      exams: ['central', 'class'],
      bullets: [
        '<strong>Nhà khoa học &amp; đối tượng (NB):</strong> Thomas Hunt Morgan phát hiện trên <strong>ruồi giấm</strong>.',
        '<strong>Liên kết gene hoàn toàn (NB/TH):</strong> Hạn chế biến dị tổ hợp nhưng duy trì ổn định nhóm tính trạng quý. Phép lai phân tích <code>AB/ab × ab/ab</code> cho KH <strong>1 : 1</strong> (cơ thể dị hợp tạo tối đa 2 loại giao tử).',
        '<strong>Cơ sở &amp; thời điểm HVG (NB/TH):</strong> Do trao đổi chéo giữa 2 chromatid khác nguồn trong cặp NST tương đồng ở <strong>kì đầu giảm phân I</strong>.',
        '<strong>Bản đồ di truyền (TH):</strong> Tần số HVG (<code>f</code>) phản ánh khoảng cách tương đối giữa 2 gene (<code>1% = 1 cM</code>); gene càng xa nhau thì <code>f</code> càng lớn (tối đa 50%).'
      ],
      formulas: [
        { label: 'Giao tử liên kết (dị hợp đều AB/ab)', expr: 'AB = ab = (1 − f) / 2', note: 'Ví dụ f = 24% → AB = ab = 38%' },
        { label: 'Giao tử hoán vị (dị hợp đều AB/ab)', expr: 'Ab = aB = f / 2', note: 'Ví dụ f = 30% → Ab = aB = 15%' }
      ],
      tables: [],
      flashcards: [
        { q: 'Hoán vị gene xảy ra vào kì nào của quá trình phân bào?', a: '<strong>Kì đầu giảm phân I</strong> (do trao đổi chéo giữa 2 chromatid khác nguồn).' },
        { q: 'Cơ thể dị hợp đều AB/ab có tần số hoán vị f = 24% tạo ra mỗi loại giao tử liên kết chiếm bao nhiêu %?', a: '<strong>38%</strong> — tính bằng (1 − 0,24) / 2.' }
      ]
    },
    {
      id: 'dt3',
      title: '3. Đột biến nhiễm sắc thể',
      summary: 'Mất đoạn, lặp đoạn Bar, đảo đoạn (không đổi lượng VCDT), chuyển đoạn, lệch bội (Down/Turner), tự đa bội & dị đa bội.',
      exams: ['central', 'class'],
      bullets: [
        '<strong>Đột biến cấu trúc (NB/TH):</strong> <em>Mất đoạn</em> (giảm số gene, dùng lập bản đồ gene); <em>Lặp đoạn</em> (vd: mắt dẹt <strong>Bar</strong> ở ruồi giấm); <em>Đảo đoạn</em> (<strong>không làm thay đổi tổng lượng VCDT</strong>); <em>Chuyển đoạn không tương đồng</em> (làm thay đổi nhóm gene liên kết).',
        '<strong>Đột biến lệch bội (NB/TH):</strong> Thể không (<code>2n−2</code>), thể một (<code>2n−1</code>, vd: hội chứng <strong>Turner XO = 45 NST</strong>), thể ba (<code>2n+1</code>, vd: <strong>Down 3 NST 21 = 47 NST</strong>). Giao tử <code>n</code> thụ tinh với <code>n−1</code> tạo hợp tử <code>2n−1</code>.',
        '<strong>Đột biến đa bội (TH):</strong> Thể <code>3n</code> thường bất thụ (quả không hạt); thể <code>4n</code> hình thành từ hợp tử <code>2n</code> khi NST nhân đôi nhưng không hình thành thoi phân bào. Thể <strong>dị đa bội</strong> hữu thụ, góp phần hình thành loài mới.',
        '<strong>Bẫy câu Đúng/Sai:</strong> Nhận định “<em>mọi đột biến NST đều có lợi</em>” là <strong>SAI</strong>.'
      ],
      formulas: [
        { label: 'Số NST đột biến số lượng', expr: 'Thể không: 2n−2 | Thể một: 2n−1 | Thể ba: 2n+1 | Tứ bội: 4n', note: 'Ví dụ 2n = 24 → thể ba = 25; thể không = 22' },
        { label: 'Thụ tinh có giao tử lệch bội', expr: 'n + (n − 1) = 2n − 1', note: 'Ví dụ 2n = 14 → 7 + 6 = 13 NST' }
      ],
      tables: [],
      flashcards: [
        { q: 'Dạng đột biến cấu trúc nào không làm thay đổi tổng lượng vật chất di truyền trên NST?', a: '<strong>Đảo đoạn</strong> (chỉ thay đổi trình tự sắp xếp gene).' },
        { q: 'Bộ NST của người mắc hội chứng Turner (Tơcnơ) là gì?', a: '<strong>2n − 1 = 45 (XO)</strong> — đột biến lệch bội thể một.' }
      ]
    },
    {
      id: 'dt4',
      title: '4. Di truyền học người & di truyền y học',
      summary: 'Sàng lọc trước sinh, chọc dò dịch ối, hội chứng Down, bệnh bạch tạng, phenylceton niệu (PKU) và phân tích phả hệ.',
      exams: ['central', 'class'],
      bullets: [
        '<strong>Phát hiện sớm &amp; sàng lọc trước sinh (NB/TH):</strong> Chọc dò dịch ối / sinh thiết gai nhau để phân tích <strong>DNA và NST</strong> giúp phát hiện sớm bệnh/tật di truyền (Down 3 NST 21, Turner XO, bệnh đột biến gene).',
        '<strong>Phenylceton niệu (PKU) &amp; Bạch tạng (TH):</strong> Đều là bệnh do <strong>allele lặn nằm trên NST thường</strong> (bố và mẹ có vai trò di truyền ngang nhau).',
        '<strong>Phân tích phả hệ PKU (VD — Thi tập trung):</strong> Đánh dấu người bệnh <code>aa</code> trước → suy ngược bố mẹ bình thường sinh con bệnh là <code>Aa</code>; anh/chị/em bình thường chưa chắc chắn kiểu gene (<code>1/3 AA : 2/3 Aa</code>).'
      ],
      formulas: [
        { label: 'Bố mẹ dị hợp (Aa × Aa)', expr: 'Con lành (A-) = 3/4 (75%) | Con bệnh (aa) = 1/4 (25%)', note: 'Nếu biết người con đã bình thường thì P(Aa) = 2/3' }
      ],
      tables: [],
      flashcards: [
        { q: 'Bệnh phenylceton niệu (PKU) và bạch tạng tuân theo quy luật di truyền nào?', a: 'Do <strong>allele lặn nằm trên NST thường</strong> quy định (bố mẹ vai trò như nhau).' },
        { q: 'Bố mẹ bình thường (Aa × Aa) sinh 1 con gái mắc PKU và 1 con trai bình thường. Biết chắc chắn kiểu gene của mấy người?', a: '<strong>3 người</strong> (bố Aa, mẹ Aa, con gái aa). Con trai bình thường có thể AA hoặc Aa.' }
      ]
    },
    {
      id: 'dt5',
      title: '5. Di truyền gene ngoài nhân',
      summary: 'Thí nghiệm Correns (hoa bốn giờ), DNA ti thể trong pháp y, bất dục đực TBC, bệnh ti thể và thay thế ti thể.',
      exams: ['central', 'class'],
      bullets: [
        '<strong>Thí nghiệm Correns (NB/TH):</strong> Cây hoa bốn giờ (hoa phấn): mẹ lá xanh × bố lá trắng → 100% lá xanh; mẹ lá khảm × bố lá xanh → đời con xuất hiện cả xanh, trắng và khảm.',
        '<strong>DNA ti thể trong pháp y &amp; tổ tiên (NB — Thi tập trung):</strong> Có nhiều bản sao trong mỗi tế bào, di truyền trực tiếp theo dòng mẹ và ít tái tổ hợp.',
        '<strong>Ứng dụng bất dục đực tế bào chất (NB/TH):</strong> Tạo dòng mẹ bất dục không tự thụ phấn → sản xuất hạt lai mà không tốn công khử đực.',
        '<strong>Bệnh di truyền ti thể &amp; thay thế ti thể (VD — Tại lớp):</strong> Biểu hiện bệnh không đồng nhất giữa các con do ti thể đột biến <strong>phân bố ngẫu nhiên</strong> khi phân bào. Kĩ thuật <strong>thay thế ti thể (chuyển nhân trứng)</strong> giúp phòng ngừa truyền bệnh.'
      ],
      formulas: [],
      tables: [],
      flashcards: [
        { q: 'Vì sao DNA ti thể được dùng phổ biến trong pháp y và xác định nguồn gốc tổ tiên?', a: 'Có <strong>nhiều bản sao</strong> trong tế bào, <strong>di truyền theo dòng mẹ</strong> và ít bị tái tổ hợp.' },
        { q: 'Vì sao các người con nhận ti thể đột biến từ cùng mẹ lại biểu hiện bệnh nặng nhẹ khác nhau?', a: 'Do ti thể đột biến <strong>phân bố ngẫu nhiên</strong> vào các tế bào con trong phân bào.' }
      ]
    }
  ],
  compareTable: {
    caption: 'Đối chiếu trọng tâm riêng giữa 2 đề: Thi tập trung vs Tại lớp',
    headers: ['Mạch nội dung', 'Trọng tâm — Thi tập trung', 'Trọng tâm — Tại lớp'],
    rows: [
      ['1. DT giới tính &amp; LK giới tính', 'Gà trống (ZZ), máu khó đông, X<sup>A</sup>X<sup>a</sup>×X<sup>A</sup>Y, xác suất con gái mù màu', 'XX/XY &amp; ZW/ZZ, gene trên Y, phân biệt X vs ngoài nhân, ruồi đực mắt trắng, con trai mù màu'],
      ['2. Liên kết &amp; Hoán vị gene', 'Morgan, số giao tử tối đa, ưu điểm LKG, tính giao tử LK &amp; HV', 'Khái niệm LKG, tỉ lệ lai phân tích, kì đầu I xảy ra HVG, tính giao tử HV &amp; LK'],
      ['3. Đột biến NST', 'Đảo đoạn, thể không (2n−2), cơ chế 4n, chuyển đoạn, bẫy “mọi ĐB đều có lợi”', 'Mất đoạn (lập bản đồ gene), lặp đoạn Bar, thể ba (2n+1), Turner XO, dị đa bội hữu thụ, giao tử n−1'],
      ['4. Di truyền người', 'Có VD: phả hệ PKU (đếm người rõ KG), chọc dò dịch ối phân tích DNA', 'Down (3 NST 21), tư vấn bệnh bạch tạng, xác suất con bình thường từ Aa×Aa'],
      ['5. Gene ngoài nhân', 'DNA ti thể pháp y/tổ tiên, lai lá khảm × lá xanh, bất dục đực TBC', 'Có VD: thay thế ti thể (chuyển nhân trứng), mức độ bệnh ti thể không đồng nhất']
    ]
  }
};

// Ghi chú trọng tâm rút ra trực tiếp từ file "Lưu ý GK1.docx" và "ĐỀ CƯƠNG SINH HỌC 12.docx"
window.BIO_EXAM_TIPS = [
  'Tin tưởng kết quả tính toán của mình: tính ra bao nhiêu thì điền đáp án bấy nhiêu, không tự nghi ngờ đề "lừa".',
  'Trong 1 cặp allele: 1 từ bố, 1 từ mẹ. Bố mẹ bình thường sinh con bị bệnh ⇒ cả bố và mẹ đều dị hợp (Aa); người con không bệnh có tỉ lệ 1/3 AA : 2/3 Aa.',
  'Phân biệt rõ: Phân li độc lập (mỗi cặp gene quy định 1 tính trạng) vs Tương tác gene (2 cặp A, B cùng quy định 1 tính trạng — nhớ kĩ 4 KG hoa đỏ A-B- và 5 KG hoa trắng).',
  'Ôn kỹ câu hỏi Đúng/Sai ở 4 mảng: Tương tác gene; So sánh gene nhân sơ – nhân thực; Nguyên nhân, ý nghĩa & hậu quả đột biến gene; Cấu trúc và hoạt động operon lac.',
  'Đột biến gene: đột biến lặn (A → a) có thể đột biến là aa; đột biến trội (a → A) có thể đột biến có 2 kiểu gene là AA hoặc Aa.',
  'Đã hiệu đính 4 lỗi nhỏ trong file tự soạn gốc: (1) RNA polymerase (không phải DNA polymerase) bám promoter; (2) Nhóm máu B là I<sup>B</sup>I<sup>B</sup>, I<sup>B</sup>I<sup>O</sup>; (3) Thêm/mất 1 cặp nu làm thay đổi ±2 nu (không phải ±1 nu); (4) Dòng cuối bảng lai đơn tính phải là aa × aa → 100% aa.'
];
