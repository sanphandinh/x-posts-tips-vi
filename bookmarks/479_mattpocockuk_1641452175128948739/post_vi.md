# Bạn đã gặp những vấn đề gì khi triển khai prop 'as' trong React?

- **Tác giả:** Matt Pocock (will be back 1st Jan) (@mattpocockuk)
- **Thời gian:** 2023-03-30 21:47:49 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/mattpocockuk/status/1641452175128948739
- **Loại:** thread (6 bài)

## Bài 1/6

Bạn đã gặp những vấn đề gì khi triển khai prop 'as' trong React?

Có vẻ như có hai cách chính để làm việc đó 🧵 https://x.com/mattpocockuk/status/1641452175128948739/photo/1

![const example1 = <Component as="a" href="awdawd" />

const example2 = (
  <Component
    as="div"
    // Property 'href' does not exist
    href="awdawd"
  />
);](image_01.jpg)

## Bài 2/6

Cách đầu tiên là tạo một discriminated union khổng lồ từ JSX.IntrinsicElements.

Về cơ bản, AsProps sẽ là:

type AsProps = {
  as: 'a';
} | { as: 'div' }

Nhưng với tất cả các props được giao (intersect) với các thành viên đúng của union. https://x.com/mattpocockuk/status/1641452179772014597/photo/1

![type AsProps = {
  [K in keyof JSX.IntrinsicElements]: {
    as: K;
  } & JSX.IntrinsicElements[K];
}[keyof JSX.IntrinsicElements];

export const Component = (props: AsProps) => {
  const Comp = props.as;
  return <Comp {...(props as any)}></Comp>;
};](image_02.jpg)

## Bài 3/6

Cách này có vẻ đúng, nhưng cũng có nghĩa là việc tính toán union đó đều được thực hiện ngay từ đầu, điều này có vẻ hơi lãng phí về mặt hiệu năng.

Sẽ thật tuyệt nếu chúng ta có thể tính toán các props còn lại một cách lười biếng (lazily) dựa trên phần tử được chọn.

## Bài 4/6

Thay vào đó, chúng ta có thể sử dụng một đối số kiểu (type argument) trên component.

Về cơ bản, cách này hoạt động giống vậy, nhưng nó nắm bắt prop 'as' rồi tính toán một cách lười biếng xem những props nào nên được giao. https://x.com/mattpocockuk/status/1641452186638118915/photo/1

![export const Component = <TAs extends keyof JSX.IntrinsicElements>(
  props: {
    as: TAs;
  } & JSX.IntrinsicElements[TAs],
) => {
  const Comp = props.as as string;
  return <Comp {...(props as any)}></Comp>;
};](image_03.jpg)

## Bài 5/6

Cả hai giải pháp này đều có vẻ hoạt động tốt.

Nhưng tôi chắc chắn rằng vấn đề thực sự phức tạp hơn thế này, và tôi rất muốn biết thêm.

Tôi đang bỏ sót điều gì?

## Bài 6/6

Một số bạn đã hỏi về:

<Component as={Link} href="/" />

Đây là một giải pháp!

https://www.typescriptlang.org/play?#code/JYWwDg9gTgLgBAJQKYEMDGMA0cDecDCE4EAdkiTAApQRgDO2AUgMoAaAogDZIjkyEk6MKAFcM0OAF84AMxog4AIiioMigNwAoTUgAekWHDSkhBIpDIU4AXjgAeTXDgAVOHpjkAJnTgBrJACeEDJwLKwAdACSFFDAgsBoXDx8PgA+oWxJvBQCQqLiUHYoJAEAfJiapQAUjnBgNPQAXLi1Tih0zc5aTtIAZGbEllQNdHbO5ZoAlDalLU7GgvCE4DZ1I+Ht3XAqMCJQJPbLYLjhp1X1tD7tcMUBk5KldgD0R6VaklqaC6YAMnG+q3OI2aeAAFioZM08nEAObqIyg4CcTwqEgAfmayHQMHCWIwADkIJ4kFJptZZjhajs9gcinBwUgZNYcBd6OEGTIHiz1mhEcjUZJnig3poPtpvvAAqhQas7EdSHwbnRmX8SL5pBzrIoUAB3Ty6zyKR4vcwKigioA https://x.com/mattpocockuk/status/1641457376346898432/photo/1

![](image_04.jpg)
