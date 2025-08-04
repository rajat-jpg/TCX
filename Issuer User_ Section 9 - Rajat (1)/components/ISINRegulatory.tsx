/**
 * SCREEN: 5.x.x
 * COMPONENT: ISINRegulatory (ISIN Generation & SEBI Compliance)
 * DEPARTMENT: ISIN & Regulatory
 */

interface ISINRegulatoryProps {
  activeView: string;
}

export function ISINRegulatory({ activeView }: ISINRegulatoryProps) {
  return (
    <div className="flex flex-1 flex-col space-y-6 p-6">
      <h1 className="text-2xl font-medium leading-tight">ISIN & Regulatory</h1>
      <p className="text-sm font-normal leading-normal text-muted-foreground">ISIN generation and regulatory compliance management</p>
    </div>
  );
}