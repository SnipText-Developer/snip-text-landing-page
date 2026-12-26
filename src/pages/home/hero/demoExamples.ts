export type DemoTemplate = {
  shortcut: string;
  description: string;
  template: string;
  variables: { name: string; placeholder: string }[];
};

export const demoTemplates: DemoTemplate[] = [
  {
    shortcut: "\\미팅날짜잡자",
    description: "미팅 가능한 시간을 알려주세요.",
    template: "미팅 가능한 시간을 알려주세요.",
    variables: [],
  },
  {
    shortcut: "\\미팅내용",
    description: "논의할 안건을 정리해주세요.",
    template: "논의할 안건을 정리해주세요.",
    variables: [],
  },
];

export function getDemoCommand(body: string, caret: number) {
  return body.slice(0, caret).match(/(?:^|\s)(\\[^\s\\]*)$/)?.[1];
}

export function fillDemoTemplate(template: DemoTemplate, values: Record<string, string>) {
  return template.template.replace(/\{\{\s*([^{}]+?)\s*\}\}/g,
    (placeholder, name: string) => values[name.trim()] ?? placeholder,
  );
}
