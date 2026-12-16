// The Task Hub's pages bring their own <main> and header ((app)/layout.tsx and the login page),
// so this layout only passes them through. Wrapping them here produced nested <main> landmarks
// and two "Accessible Task Hub" headings on every page.
export default function TaskHubLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
