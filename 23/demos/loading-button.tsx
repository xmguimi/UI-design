import { LoadingButton } from "../components/loading-button.tsx";

export function Demo() {
  return (
    <LoadingButton
      onAction={() => new Promise((r) => setTimeout(r, 1600))}
      loadingText="提交中"
      successText="已完成"
    >
      提交表单
    </LoadingButton>
  );
}
