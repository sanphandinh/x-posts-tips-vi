# Hướng dẫn từng bước để Ralph hoạt động và ship code

- **Tác giả:** Ryan Carson (@ryancarson)
- **Thời gian:** 2026-01-06 21:37:03 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/ryancarson/status/2008548371712135632
- **Loại:** article

![Ảnh bìa](image_01.jpg)

Mọi người đang khen Ralph hết lời. Nó là gì vậy?

Ralph là một vòng lặp viết code bằng AI tự động, ship tính năng trong lúc bạn ngủ.

Được tạo bởi @GeoffreyHuntley và giới thiệu trong [bài viết gốc của anh ấy](https://ghuntley.com/ralph), nó chạy @AmpCode (hoặc agent tùy bạn chọn) lặp đi lặp lại cho đến khi mọi task hoàn thành.

Mỗi vòng lặp là một context window mới (giữ các thread gọn và nhỏ). Bộ nhớ được lưu lại qua lịch sử git và các file text.

Tôi chạy nó lần đầu và đã ship một tính năng tối qua. Tôi mê nó rồi.

> Bài đăng được nhúng: https://x.com/i/status/2008383176339579040

---

### Cách nó hoạt động

(Đây là [repo GitHub đầy đủ](https://github.com/snarktank/ralph) để bạn tải về và thử.)

Một vòng lặp bash:

1. Đưa một prompt vào AI agent của bạn

1. Agent chọn story tiếp theo từ prd.json

1. Agent triển khai story đó

1. Agent chạy typecheck + test

1. Agent commit nếu đạt

1. Agent đánh dấu story đã xong

1. Agent ghi lại những điều học được

1. Vòng lặp lặp lại cho đến khi xong

Bộ nhớ chỉ được lưu qua:

- Các commit git

- progress.txt (những điều học được)

- prd.json (trạng thái task)

---

Cấu trúc file

```bash
scripts/ralph/
├── ralph.sh
├── prompt.md
├── prd.json
└── progress.txt
```

> Dịch: Thư mục `scripts/ralph/` gồm các file `ralph.sh`, `prompt.md`, `prd.json` và `progress.txt` (tên file giữ nguyên).

---

### ralph.sh

Vòng lặp:

```bash
#!/bin/bash
set -e

MAX_ITERATIONS=${1:-10}
SCRIPT_DIR="$(cd "$(dirname \
  "${BASH_SOURCE[0]}")" && pwd)"

echo "🚀 Starting Ralph"

for i in $(seq 1 $MAX_ITERATIONS); do
  echo "═══ Iteration $i ═══"
  
  OUTPUT=$(cat "$SCRIPT_DIR/prompt.md" \
    | amp --dangerously-allow-all 2>&1 \
    | tee /dev/stderr) || true
  
  if echo "$OUTPUT" | \
    grep -q "<promise>COMPLETE</promise>"
  then
    echo "✅ Done!"
    exit 0
  fi
  
  sleep 2
done

echo "⚠️ Max iterations reached"
exit 1
```

> Dịch: "🚀 Bắt đầu Ralph"; "═══ Vòng lặp $i ═══"; "✅ Xong!"; "⚠️ Đã đạt số vòng lặp tối đa". Script đọc `prompt.md`, đưa vào agent `amp` với quyền cho phép tất cả, và dừng khi đầu ra chứa `<promise>COMPLETE</promise>`.

Cấp quyền thực thi:

```bash
chmod +x scripts/ralph/ralph.sh
```

> Dịch: Cấp quyền thực thi cho file `scripts/ralph/ralph.sh`.

Các agent khác:

- Claude Code: `claude --dangerously-skip-permissions`

---

### prompt.md

Hướng dẫn cho mỗi vòng lặp:

```markdown
# Ralph Agent Instructions

## Your Task

1. Read `scripts/ralph/prd.json`
2. Read `scripts/ralph/progress.txt`
   (check Codebase Patterns first)
3. Check you're on the correct branch
4. Pick highest priority story 
   where `passes: false`
5. Implement that ONE story
6. Run typecheck and tests
7. Update AGENTS.md files with learnings
8. Commit: `feat: [ID] - [Title]`
9. Update prd.json: `passes: true`
10. Append learnings to progress.txt

## Progress Format

APPEND to progress.txt:

## [Date] - [Story ID]
- What was implemented
- Files changed
- **Learnings:**
  - Patterns discovered
  - Gotchas encountered
---

## Codebase Patterns

Add reusable patterns to the TOP 
of progress.txt:

## Codebase Patterns
- Migrations: Use IF NOT EXISTS
- React: useRef<Timeout | null>(null)

## Stop Condition

If ALL stories pass, reply:
<promise>COMPLETE</promise>

Otherwise end normally.
```

> Dịch: **Hướng dẫn cho Ralph Agent** — **Nhiệm vụ của bạn:** 1. Đọc `scripts/ralph/prd.json`; 2. Đọc `scripts/ralph/progress.txt` (kiểm tra mục Codebase Patterns trước); 3. Kiểm tra bạn đang ở đúng branch; 4. Chọn story có ưu tiên cao nhất mà `passes: false`; 5. Triển khai MỘT story đó; 6. Chạy typecheck và test; 7. Cập nhật các file AGENTS.md với những điều học được; 8. Commit: `feat: [ID] - [Title]`; 9. Cập nhật prd.json: `passes: true`; 10. Ghi thêm những điều học được vào progress.txt. **Định dạng tiến độ:** GHI THÊM vào progress.txt theo mẫu "[Ngày] - [ID story]", gồm những gì đã triển khai, các file đã thay đổi, và **Những điều học được:** các pattern phát hiện được, các bẫy đã gặp. **Codebase Patterns:** Thêm các pattern tái sử dụng được lên ĐẦU file progress.txt, ví dụ: Migrations: dùng IF NOT EXISTS; React: useRef<Timeout | null>(null). **Điều kiện dừng:** Nếu TẤT CẢ story đều đạt, trả lời `<promise>COMPLETE</promise>`; nếu không, kết thúc bình thường.

---

### prd.json

Danh sách task của bạn:

```json
{
  "branchName": "ralph/feature",
  "userStories": [
    {
      "id": "US-001",
      "title": "Add login form",
      "acceptanceCriteria": [
        "Email/password fields",
        "Validates email format",
        "typecheck passes"
      ],
      "priority": 1,
      "passes": false,
      "notes": ""
    }
  ]
}
```

> Dịch: Branch tên là `ralph/feature`; story `US-001` có tiêu đề "Thêm form đăng nhập", tiêu chí chấp nhận gồm "Các trường email/mật khẩu", "Kiểm tra định dạng email", "typecheck đạt", độ ưu tiên 1, chưa đạt (`passes: false`), ghi chú trống.

Các trường chính:

- `branchName` — branch sẽ dùng

- `priority` — càng thấp càng làm trước

- `passes` — đặt thành true khi xong

---

### progress.txt

Bắt đầu với ngữ cảnh:

```markdown
# Ralph Progress Log
Started: 2024-01-15

## Codebase Patterns
- Migrations: IF NOT EXISTS
- Types: Export from actions.ts

## Key Files
- db/schema.ts
- app/auth/actions.ts
---
```

> Dịch: **Nhật ký tiến độ của Ralph**, bắt đầu: 2024-01-15. **Codebase Patterns:** Migrations: IF NOT EXISTS; Types: export từ actions.ts. **Các file chính:** db/schema.ts, app/auth/actions.ts.

Ralph ghi thêm vào sau mỗi story.

Các pattern tích lũy qua các vòng lặp.

---

### Chạy Ralph

```bash
./scripts/ralph/ralph.sh 25
```

> Dịch: Chạy script `ralph.sh` với tối đa 25 vòng lặp.

Chạy tối đa 25 vòng lặp.

Ralph sẽ:

- Tạo branch tính năng

- Hoàn thành từng story một

- Commit sau mỗi story

- Dừng khi tất cả đều đạt

---

### Các yếu tố quyết định thành công

1. Story nhỏ

Phải vừa trong một context window.

```plaintext
❌ Too big:
> "Build entire auth system"
✅ Right size:
> "Add login form"
> "Add email validation"
> "Add auth server action"
```

> Dịch: ❌ Quá lớn: "Xây dựng toàn bộ hệ thống xác thực". ✅ Đúng kích thước: "Thêm form đăng nhập", "Thêm kiểm tra email", "Thêm server action cho xác thực".

2. Vòng phản hồi

Ralph cần phản hồi nhanh:

- `npm run typecheck`

- `npm test`

Không có những thứ này, code lỗi sẽ chồng chất.

3. Tiêu chí rõ ràng

```plaintext
❌ Vague:
> "Users can log in"
✅ Explicit:
> - Email/password fields
> - Validates email format
> - Shows error on failure
> - typecheck passes
> - Verify at localhost:$PORT/login (PORT defaults to 3000)
```

> Dịch: ❌ Mơ hồ: "Người dùng đăng nhập được". ✅ Rõ ràng: các trường email/mật khẩu; kiểm tra định dạng email; hiện lỗi khi thất bại; typecheck đạt; kiểm chứng tại localhost:$PORT/login (PORT mặc định là 3000).

4. Những điều học được tích lũy

Đến story thứ 10, Ralph đã biết các pattern từ story 1-9.

Có hai nơi lưu những điều học được:

1. progress.txt — bộ nhớ phiên cho các vòng lặp của Ralph

1. AGENTS.md — tài liệu vĩnh viễn cho con người và các agent sau này

Trước khi commit, Ralph cập nhật các file AGENTS.md trong các thư mục có file đã sửa nếu nó phát hiện các pattern tái sử dụng được (bẫy, quy ước, phụ thuộc).

5. Cập nhật AGENTS.md

Ralph cập nhật AGENTS.md khi nó học được điều gì đáng lưu lại:

```plaintext
✅ Good additions:
- "When modifying X, also update Y"
- "This module uses pattern Z"
- "Tests require dev server running"
❌ Don't add:
- Story-specific details
- Temporary notes
- Info already in progress.txt
```

> Dịch: ✅ Bổ sung tốt: "Khi sửa X, cũng cập nhật Y"; "Module này dùng pattern Z"; "Test yêu cầu dev server đang chạy". ❌ Đừng thêm: chi tiết riêng của story; ghi chú tạm thời; thông tin đã có trong progress.txt.

6. Test trên trình duyệt

Với các thay đổi giao diện, hãy dùng [dev-browser skill](https://github.com/SawyerHood/dev-browser) của @sawyerhood. Nạp nó bằng `Load the dev-browser skill` (Dịch: Nạp dev-browser skill), rồi:

```bash
# Start the browser server
~/.config/amp/skills/dev-browser/server.sh &
# Wait for "Ready" message

# Write scripts using heredocs
cd ~/.config/amp/skills/dev-browser && npx tsx <<'EOF'
import { connect, waitForPageLoad } from "@/client.js";

const client = await connect();
const page = await client.page("test");
await page.setViewportSize({ width: 1280, height: 900 });
const port = process.env.PORT || "3000";
await page.goto(`http://localhost:${port}/your-page`);
await waitForPageLoad(page);
await page.screenshot({ path: "tmp/screenshot.png" });
await client.disconnect();
EOF
```

> Dịch: Khởi động server trình duyệt; chờ thông báo "Ready" (Sẵn sàng); viết script bằng heredoc: kết nối trình duyệt, mở trang "test", đặt kích thước viewport 1280×900, vào `http://localhost:${port}/your-page`, chờ trang tải xong, chụp màn hình lưu vào `tmp/screenshot.png`, rồi ngắt kết nối.

Chưa hoàn thành cho đến khi kiểm chứng bằng ảnh chụp màn hình.

---

### Các bẫy thường gặp

Migration có tính idempotent (chạy lại nhiều lần vẫn an toàn):

```sql
ADD COLUMN IF NOT EXISTS email TEXT;
```

> Dịch: Thêm cột `email` kiểu TEXT nếu cột đó chưa tồn tại.

Prompt tương tác:

```bash
echo -e "\n\n\n" | npm run db:generate
```

> Dịch: Gửi ba dòng trống vào lệnh `npm run db:generate` để trả lời các prompt tương tác.

Thay đổi schema:

Sau khi sửa schema, hãy kiểm tra:

- Server action

- Component giao diện

- API route

Sửa các file liên quan là được:

Nếu typecheck yêu cầu thay đổi khác, cứ làm. Đó không phải mở rộng phạm vi.

---

### Theo dõi

```bash
# Story status
cat scripts/ralph/prd.json | \
jq '.userStories[] | {id, passes}'
# Learnings
cat scripts/ralph/progress.txt
# Commits
git log --oneline -10
```

> Dịch: Xem trạng thái story trong `prd.json`; xem những điều học được trong `progress.txt`; xem 10 commit gần nhất.

---

### Kết quả thực tế

Chúng tôi đã xây dựng một hệ thống đánh giá:

- 13 user story

- ~15 vòng lặp

- Mỗi vòng 2-5 phút

- Tổng cộng ~1 giờ

Những điều học được tích lũy dần. Đến story thứ 10, Ralph đã biết các pattern của chúng tôi.

---

### Khi nào KHÔNG nên dùng

- Công việc khám phá

- Refactor lớn mà không có tiêu chí

- Code nhạy cảm về bảo mật

- Bất cứ thứ gì cần con người xem xét

---

Để xem video hướng dẫn cách dùng Ralph rất hay, hãy xem video của @mattpocockuk ...

> Bài đăng được nhúng: https://x.com/i/status/2008200878633931247
