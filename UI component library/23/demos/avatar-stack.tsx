import { AvatarStack } from "../components/avatar-stack.tsx";

export function Demo() {
  return (
    <AvatarStack
      avatars={[
        { name: "Ada Lovelace" },
        { name: "Alan Turing" },
        { name: "Grace Hopper" },
        { name: "Linus Torvalds" },
        { name: "Margaret Hamilton" },
      ]}
      max={4}
    />
  );
}
