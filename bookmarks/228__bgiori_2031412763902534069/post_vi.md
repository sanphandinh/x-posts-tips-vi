# Đừng bỏ 20 đô cho một lần review code. Hãy xây PR agent tùy chỉnh trên Cloudflare với chi phí chỉ vài xu

- **Tác giả:** Brian Giori (@_bgiori)
- **Thời gian:** 2026-03-10 23:51:59 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/_bgiori/status/2031412763902534069
- **Loại:** article

![Ảnh bìa](image_01.jpg)

[Claude Code Action](https://[github.com/anthropi](https://[developers.ope](https://cursor.com/blog/bugbot-autofix)nai.com/codex/github-action/)cs/claude-code-action) của Anthropic, Codex GitHub Action của OpenAI, Bugbot Autofix của Cursor — mọi người hiện đều đang ra mắt bot review PR, và tất cả đều muốn bạn trả một khoản phí cao.

Các công cụ này rất tốt cho review code nói chung, nhưng còn mọi thứ khác thì sao? Nếu bạn muốn một agent thêm instrumentation analytics vào các tính năng mới, tự động tạo độ bao phủ kiểm thử còn thiếu, giữ tài liệu đồng bộ với các thay đổi code, hoặc thực thi các mẫu API nội bộ mà nhóm của bạn quan tâm — và làm điều đó dưới dạng một PR với review của con người và xuất bản chỉ bằng một cú nhấp thì sao?

Mẫu chúng tôi mô tả trong bài viết này mở rộng được tới bất kỳ trường hợp sử dụng nào trong số đó. Nó là một workflow chung để chạy các skill agent tùy chỉnh trên pull request: agent đọc diff, làm công việc của nó trong một sandbox cô lập, đẩy lên một nhánh riêng, đăng một bài review với các bình luận inline, và cho tác giả một nút một cú nhấp để merge. Đổi skill, và bạn có một agent hoàn toàn khác.

Chúng tôi đã không xấu hổ mà ăn cắp mẫu workflow này từ [Bugbot Autofix](https://cursor.com/blog/bugbot-autofix) của @cursor_ai, thứ chúng tôi sử dụng trên mọi repo của mình nội bộ. Cách tiếp cận của Bugbot rất thanh lịch: agent thực hiện sửa chữa của nó, đẩy nó lên một nhánh riêng, rồi đăng một bình luận PR với một nút một cú nhấp để merge các thay đổi vào. Con người review diff và quyết định. Chúng tôi đã tổng quát hóa mẫu đó thành thứ bạn có thể cắm bất kỳ skill nào vào.

## Trường hợp sử dụng đầu tiên của chúng tôi: theo dõi sự kiện tự động tại Amplitude

Tại @Amplitude_HQ, chúng tôi đang xây dựng các PR agent tự động thêm instrumentation theo dõi sự kiện vào pull request. Không con người nào phải nghĩ về việc theo dõi cái gì, viết code, hay review xem analytics có đúng không. Agent đọc diff, quyết định điều gì quan trọng, viết code theo dõi, xác thực nó biên dịch được, và đăng một bài review — tất cả trước khi tác giả yêu cầu review.

![](image_02.jpg)

Nhưng kiến trúc không đặc thù cho analytics. Cùng một pipeline prepare → review → publish hoạt động cho bất kỳ skill nào bạn muốn chạy đối với một PR. Theo dõi sự kiện chỉ là cái đầu tiên chúng tôi đang ra mắt.

## Stack

- [Cloudflare Workers](https://developers.cloudflare.com/workers/) — Bề mặt API. Nhận webhook GitHub, phục vụ các liên kết capability.

- [Cloudflare Workflows](https://developers.cloudflare.com/workflows/) — Điều phối. Thực thi nhiều bước bền bỉ, có thể thử lại cho các tác vụ agent chạy dài.

- [Cloudflare Sandbox](https://developers.cloudflare.com/sandbox/) — Cô lập. Một container Linux dùng một lần cho mỗi instance workflow.

- [Flue](https://flueframework.com/) — Framework agent sandbox. Quản lý các sandbox, proxy các secret, và điều phối agent bên trong mỗi container. (Cảm ơn @FredKSchott!)

- [OpenCode](https://opencode.ai/) — Coding agent mã nguồn mở, không phụ thuộc model, được xây dựng cho tính linh hoạt và môi trường headless. Chạy bên trong mỗi sandbox, chỉnh sửa tệp, thực thi lệnh shell, và suy luận về codebase. (@opencode)

- [Cloudflare KV](https://developers.cloudflare.com/kv/) — Trạng thái. Các bản ghi bàn giao giữa các giai đoạn prepare và publish.

## Bước 1: Prepare — từ PR được mở đến review của agent

Khi một pull request mở trên GitHub, một webhook chạm vào Cloudflare Worker của chúng tôi. Worker xác thực chữ ký, chuẩn hóa metadata PR, và bắt đầu một instance Workflow bền bỉ. Từ đó, [Flue](https://flueframew[ork.com/) thiết lập ](https://developers.cloudflare.com/sandbox/)một Clou[dflare S](https://opencode.ai/)andbox cô lập, clone repo, checkout nhánh PR, và bàn giao cho OpenCode.

OpenCode tải và chạy một skill từ một repository khác. Skill theo dõi của chúng tôi bảo agent đánh giá diff, khám phá các mẫu theo dõi hiện có, lên kế hoạch các sự kiện và thuộc tính, triển khai code, và xác thực bản build. Nhưng bạn có thể đổi cái này lấy bất kỳ skill nào: review code tùy chỉnh, tạo độ bao phủ kiểm thử cho code chưa được kiểm thử, đồng bộ tài liệu với các thay đổi API, hoặc thực thi các mẫu nội bộ trên một monorepo. Workflow prepare không quan tâm skill làm gì — nó chỉ chạy nó và thu thập kết quả có cấu trúc.

![](image_03.jpg)

ID workflow được suy ra từ số PR và head SHA, cho chúng tôi khả năng khử trùng lặp tự nhiên. Nếu cùng một commit kích hoạt hai lần, [Cloudflare Workflows](https://developers.cloudflare.com/workflows/) xử lý xung đột. Mỗi lời gọi step.do() có thể thử lại độc lập với timeout riêng của nó.

```typescript
class PrPrepareWorkflow extends WorkflowEntrypoint {
  async run(event, step) {
    await step.do('setup', { timeout: '5 minutes' }, async () => {
      await setupFlueRuntime(flue, sandbox);
      await ensureRepositoryWorkspace({ runtime: flue, repoName, defaultBranch });
      await checkoutPullRequestHeadBranch({ runtime: flue, ... });
    });

    const result = await step.do('agent', { timeout: '1 hour' }, async () => {
      return runSkill(flue.client);
    });

    // Commit, push, post review...
  }
}
```

*Bản dịch tiếng Việt: Lớp `PrPrepareWorkflow` mở rộng `WorkflowEntrypoint`; phương thức `run(event, step)` trước tiên chạy bước 'setup' (thiết lập) với timeout '5 minutes' (5 phút) để thiết lập runtime Flue, đảm bảo workspace repository, và checkout nhánh head của pull request; sau đó chạy bước 'agent' với timeout '1 hour' (1 giờ) để chạy skill; cuối cùng commit, push, đăng review...*

Chúng tôi cũng tạo [GitHub Check Runs](https://docs.github.com/en/rest/checks/runs) ở đầu mỗi workflow để PR hiển thị một check đang tiến hành. Nếu workflow thất bại, check cũng thất bại, cho tác giả khả năng hiển thị rõ ràng.

## Sandbox và proxy có phạm vi

![](image_04.jpg)

[Cloudflare Sandbox](https://developers.cloudflare.com/sandbox/) là thứ làm cho toàn bộ việc này an toàn. Mỗi instance workflow có container dùng một lần riêng của nó. Chúng tôi clone repository vào đó, cấp cho agent quyền truy cập shell, và tháo dỡ nó khi workflow kết thúc.

```typescript
const sandbox = getSandbox(env.Sandbox, event.instanceId, {
  sleepAfter: '60m',
});
```

*Bản dịch tiếng Việt: Lấy sandbox từ `env.Sandbox` theo ID instance của sự kiện, với `sleepAfter: '60m'` (ngủ sau 60 phút).*

Điều cốt yếu là chúng tôi không cấp cho agent quyền truy cập mạng không hạn chế. [Flue](https://flueframework.com/) thiết lập các proxy có phạm vi kiểm soát chính xác những gì sandbox có thể chạm tới:

- Anthropic API — cho các lời gọi model

- GitHub API — chỉ đọc theo mặc định, với các quyền ghi cụ thể cho git và github GraphQL

```typescript
const proxies = {
  anthropic: anthropic(),
  github: github({
    policy: {
      base: 'allow-read',
      allow: [
        { method: 'POST', path: '/graphql', body: githubBody.graphql() },
        { method: 'POST', path: '/**/git-receive-pack' },
      ],
    },
  }),
};
```

*Bản dịch tiếng Việt: Các proxy gồm `anthropic` cho Anthropic và `github` cho GitHub, với chính sách cơ sở 'allow-read' (cho phép đọc) và cho phép thêm: POST tới '/graphql' với body GraphQL của GitHub, và POST tới '/**/git-receive-pack'.*

Flue bổ sung là lớp proxy: các secret có phạm vi, dựa trên phiên, không bao giờ chạm vào môi trường của container, vì vậy agent có thể thực hiện các lời gọi API LLM và GitHub mà không bao giờ thấy một token thô.

## Skill và đầu ra có kiểu

[Flue](https://flueframework.com/) cho workflow của bạn [ba primitive](https://opencode.ai/) để kiểm soát những gì OpenCode làm bên trong sandbox:

- flue.shell(command) — chạy một lệnh shell trong sandbox

- flue.prompt(text, { result }) — lời gọi LLM một lần với đầu ra có kiểu tùy chọn

- flue.skill(name, { result }) — ủy quyền một tác vụ phức tạp cho OpenCode bằng một tệp skill

Insight chính là skill. Một skill là một tệp markdown mô tả một tác vụ nhiều bước OpenCode nên thực hiện tự chủ. Agent đọc hướng dẫn, sử dụng các công cụ của nó (shell, chỉnh sửa tệp, v.v.), và trả về một kết quả có cấu trúc. Đây là thứ làm cho mẫu này trở nên chung — pipeline prepare/publish giữ nguyên, bạn chỉ đổi skill.

Đối với trường hợp sử dụng theo dõi của chúng tôi, skill bảo agent:

1. Đánh giá diff của nhánh đối với merge base

1. Khám phá các mẫu theo dõi hiện có trong codebase

1. Lên kế hoạch các sự kiện, thuộc tính, và vị trí đặt

1. Triển khai code theo dõi và xác thực bản build

Và chúng tôi nhận lại đầu ra có kiểu — không phải văn xuôi:

```typescript
const TrackingResult = v.object({
  trackingRequired: v.boolean(),
  reasoning: v.string(),
  trackingPlan: v.optional(v.array(v.object({
    eventName: v.string(),
    eventProperties: v.array(v.object({
      name: v.string(),
      type: v.string(),
      description: v.string(),
    })),
    eventDescriptionAndReasoning: v.string(),
    implementationLocations: v.array(v.object({
      filePath: v.string(),
      originalLineNumberPreChanges: v.number(),
    })),
  }))),
});

const result = await flue.skill('tracking-implementation', {
  result: TrackingResult,
});
```

*Bản dịch tiếng Việt: Schema `TrackingResult` là một đối tượng gồm `trackingRequired` (có cần theo dõi không, kiểu boolean), `reasoning` (lý do, kiểu chuỗi), và `trackingPlan` tùy chọn (kế hoạch theo dõi) là một mảng các đối tượng gồm `eventName` (tên sự kiện), `eventProperties` (các thuộc tính sự kiện, mỗi thuộc tính có tên, kiểu, mô tả), `eventDescriptionAndReasoning` (mô tả sự kiện và lý do), và `implementationLocations` (các vị trí triển khai, mỗi vị trí có đường dẫn tệp và số dòng gốc trước thay đổi). Sau đó gọi `flue.skill('tracking-implementation', ...)` với schema kết quả đó.*

Đầu ra có cấu trúc là thứ làm cho mọi thứ phía sau trở nên khả thi. Chúng tôi sử dụng kế hoạch theo dõi để tạo các bình luận review inline, xây dựng bản xem trước diff, và quyết định phê duyệt hay yêu cầu thay đổi — tất cả mà không cần phân tích ngôn ngữ tự nhiên. Một skill khác sẽ trả về một schema khác, nhưng workflow xử lý nó theo cùng một cách.

## Bước 2: Publish — mẫu Bugbot Autofix

Đây là nơi chúng tôi ăn cắp trực tiếp từ [Bugbot Autofix](https://cursor.com/blog/bugbot-autofix). Agent không bao giờ đẩy trực tiếp lên nhánh PR. Thay vào đó, nó commit lên một nhánh riêng, rồi đăng một bình luận PR với một nút merge một cú nhấp — đúng như Bugbot làm. Con người review diff và quyết định các thay đổi có được đưa vào hay không.

Mẫu này là thứ làm cho các workflow agent-trên-PR đáng tin cậy bất kể skill nào đang chạy. Dù agent đã thêm code theo dõi, tạo các bài kiểm thử còn thiếu, hay cập nhật tài liệu cũ — tác giả luôn được review trước khi bất cứ thứ gì được đưa vào.

Khi prepare kết thúc, chúng tôi tạo một liên kết capability — một URL chứa một ID bàn giao và một token đã băm — và đăng nó trong bình luận review PR. Khi tác giả nhấp vào nó, Worker xác thực token, kiểm tra head PR chưa thay đổi, và bắt đầu workflow publish.

![](image_05.jpg)

Workflow publish khởi tạo một sandbox mới, checkout nhánh PR, fetch nhánh prepare, và merge. Nếu có xung đột (vì PR đã tiến lên kể từ khi prepare chạy), OpenCode nhận một skill thứ hai — merge-conflict-resolution — để giải quyết chúng. Sau đó chúng tôi commit, push, giải quyết các thread review cũ, và bác bỏ bài review prepare.

### Vì sao hai giai đoạn quan trọng

- Con người vẫn kiểm soát — Agent có thể làm công việc thực sự, nhưng không có gì được đưa vào mà không có phê duyệt tường minh

- Phát hiện cũ — Nếu head PR thay đổi sau prepare, liên kết publish tự động bị vô hiệu hóa

- Giải quyết xung đột — Workflow publish có thể giao các xung đột merge lại cho agent

- Khả năng kiểm toán — Mỗi lần prepare tạo một commit git thực sự trên một nhánh có tên, vì vậy bạn có thể kiểm tra diff trước khi nó được đưa vào

- Không phụ thuộc skill — Pipeline prepare/publish không thay đổi khi bạn thêm một skill mới

## Bước 3: Kích hoạt lại qua bình luận

Tác giả có thể chạy lại agent bất cứ lúc nào bằng cách bình luận @amplitude track trên PR. Trình xử lý webhook nhặt nó lên, fetch head SHA mới nhất, và tạo một instance workflow prepare mới.

![](image_06.jpg)

Điều này hữu ích khi PR đã thay đổi kể từ lần prepare cuối, hoặc khi tác giả muốn một phân tích mới sau khi cập nhật code. Bạn có thể mở rộng điều này để hỗ trợ nhiều cụm từ kích hoạt cho các skill khác nhau — @amplitude track cho analytics, @amplitude secure cho bảo mật, v.v.

## Tác giả PR thấy gì

Khi agent kết thúc, PR nhận được:

1. Một GitHub Check Run hiển thị trạng thái skill (ví dụ "Amplitude — Tracking changes prepared" [chú thích của người dịch: "Amplitude — Các thay đổi theo dõi đã được chuẩn bị"])

1. Một bài review PR với:

- Một bản tóm tắt agent đã làm gì và vì sao

- Các bình luận inline trên đúng các dòng nơi thay đổi được thực hiện

- Một bản xem trước diff có thể thu gọn hiển thị các thay đổi đã chuẩn bị

- Một nút Merge Changes (liên kết capability)

- Hướng dẫn để chạy lại skill

Nếu không cần thay đổi nào, agent phê duyệt PR với lý do của nó.

Nếu tác giả nhấp merge, check run cập nhật để hiển thị publish đang tiến hành, và các thay đổi được đưa vào nhánh PR dưới dạng một merge commit.

## Điểm rút ra chính

1. Ăn cắp workflow Bugbot Autofix. Bugbot Autofix của Cursor [đẩy các sửa chữa lên một nhánh riêng và cho tác giả một nút merge một cú nhấp](https://cursor.com/blog/bugbot-autofix). Đó là mẫu UX đúng cho bất kỳ PR agent nào: agent làm việc cô lập, con người review diff, một cú nhấp để merge. Chúng tôi sao chép nó nguyên vẹn, và nó tổng quát hóa tới bất kỳ skill nào.

1. Mẫu này không phụ thuộc skill. Pipeline prepare → review → publish không biết hay quan tâm agent làm gì bên trong sandbox. Đổi tệp markdown skill và schema kết quả, và bạn có một agent hoàn toàn khác chạy đối với cùng các PR với cùng workflow có con người trong vòng lặp.

1. Workflow > trình xử lý yêu cầu cho các tác vụ agent. Các tác vụ agent chạy dài, hay lỗi, và nhiều bước. Cloudflare Workflows cho bạn thử lại theo từng bước, timeout độc lập, và thực thi bền bỉ. Một yêu cầu Worker thô sẽ sụp đổ dưới một lần chạy agent 10 phút.

1. Đầu ra agent có kiểu mở khóa tự động hóa thực sự. Nếu agent của bạn trả về văn xuôi, bạn sẽ dành nửa workflow để phân tích nó. Nếu nó trả về dữ liệu có cấu trúc (thông qua các schema [Valibot](https://valibot.dev/) trong trường hợp của chúng tôi), bạn có thể đưa đầu ra trực tiếp vào các lời gọi API GitHub, bình luận review, và máy trạng thái.

1. An toàn là kiến trúc, không phải prompting. Chúng tôi băm token capability thay vì lưu secret thô. Chúng tôi giới hạn phạm vi truy cập mạng thông qua proxy. Chúng tôi cô lập thực thi trong sandbox. Chúng tôi vô hiệu hóa bàn giao khi head PR thay đổi. Không điều nào trong số này là về model — nó là về hệ thống xung quanh nó.
