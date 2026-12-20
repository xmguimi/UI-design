import { Timeline } from "../components/timeline.tsx";

export function Demo() {
  return (
    <div className="w-[min(460px,90vw)]">
      <Timeline
        items={[
          { id: "1", title: "抓取注册表", meta: "第一步", body: "从 registry.json 拿到全部条目与其依赖。" },
          { id: "2", title: "落盘源码", meta: "第二步", body: "把 files[].content 原样写入 components 目录。" },
          { id: "3", title: "打包预览", meta: "第三步", body: "esbuild 打成单文件，逐条渲染并可复制。" },
        ]}
      />
    </div>
  );
}
