interface ReportPrintHeaderProps {
  title: string;
  period: string;
}

export default function ReportPrintHeader({ title, period }: ReportPrintHeaderProps) {
  const generatedDate = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="print-header mb-6 hidden print:block">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-sm mt-2">
        <strong>Period:</strong> {period}
      </p>
      <p className="text-sm">
        <strong>Generated:</strong> {generatedDate}
      </p>
    </div>
  );
}

