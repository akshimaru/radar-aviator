import { AnalysisResultLoader } from "@/components/analysis/analysis-result-loader";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <AnalysisResultLoader id={id} />;
}

