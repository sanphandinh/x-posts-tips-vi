# What issues have you had implementing the 'as' prop in React?

- **Tác giả:** Matt Pocock (will be back 1st Jan) (@mattpocockuk)
- **Thời gian:** 2023-03-30 21:47:49 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/mattpocockuk/status/1641452175128948739
- **Loại:** thread (6 bài)

## Bài 1/6

What issues have you had implementing the 'as' prop in React?

Seems like there are two main ways of doing it 🧵 https://x.com/mattpocockuk/status/1641452175128948739/photo/1

![const example1 = <Component as="a" href="awdawd" />

const example2 = (
  <Component
    as="div"
    // Property 'href' does not exist
    href="awdawd"
  />
);](image_01.jpg)

## Bài 2/6

The first way is to generate a huge discriminated union from JSX.IntrinsicElements.

AsProps would basically be:

type AsProps = {
  as: 'a';
} | { as: 'div' }

But with all the props intersected with the correct members of the union. https://x.com/mattpocockuk/status/1641452179772014597/photo/1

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

This seems correct, but also means that the computation of that union is all done upfront, which seems a bit wasteful performance-wise.

It would be great if we could lazily compute the other props based on the element chosen.

## Bài 4/6

Instead, we can use a type argument on the component.

This basically acts the same way, but captures the 'as' prop then lazily computes which props should be intersected. https://x.com/mattpocockuk/status/1641452186638118915/photo/1

![export const Component = <TAs extends keyof JSX.IntrinsicElements>(
  props: {
    as: TAs;
  } & JSX.IntrinsicElements[TAs],
) => {
  const Comp = props.as as string;
  return <Comp {...(props as any)}></Comp>;
};](image_03.jpg)

## Bài 5/6

Both of these solutions seem to work fine.

But I'm sure that the real problem is more complex than this, and I'm keen to know more.

What am I missing?

## Bài 6/6

Several of you have been asking about:

<Component as={Link} href="/" />

Here's a solution!

https://www.typescriptlang.org/play?#code/JYWwDg9gTgLgBAJQKYEMDGMA0cDecDCE4EAdkiTAApQRgDO2AUgMoAaAogDZIjkyEk6MKAFcM0OAF84AMxog4AIiioMigNwAoTUgAekWHDSkhBIpDIU4AXjgAeTXDgAVOHpjkAJnTgBrJACeEDJwLKwAdACSFFDAgsBoXDx8PgA+oWxJvBQCQqLiUHYoJAEAfJiapQAUjnBgNPQAXLi1Tih0zc5aTtIAZGbEllQNdHbO5ZoAlDalLU7GgvCE4DZ1I+Ht3XAqMCJQJPbLYLjhp1X1tD7tcMUBk5KldgD0R6VaklqaC6YAMnG+q3OI2aeAAFioZM08nEAObqIyg4CcTwqEgAfmayHQMHCWIwADkIJ4kFJptZZjhajs9gcinBwUgZNYcBd6OEGTIHiz1mhEcjUZJnig3poPtpvvAAqhQas7EdSHwbnRmX8SL5pBzrIoUAB3Ty6zyKR4vcwKigioA https://x.com/mattpocockuk/status/1641457376346898432/photo/1

![](image_04.jpg)
